import { Router, Request, Response, NextFunction } from "express"
import bcrypt from "bcrypt"
import db from "../db"
import { editarZod } from "../schemas"
import validarToken from "../middlewares/verificarToken"
import soloPropietario from "../middlewares/soloPropietario"

const router = Router()


router.use(validarToken)


router.get("/", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const usuarios = await db.query("SELECT id, nombre, email, edad FROM usuarios ORDER BY id")
        res.status(200).json(usuarios.rows)
    } catch (error) {
        next(error)
    }
})

router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id)
        if (!Number.isInteger(id)) {
            res.status(400).send("id invalido")
            return
        }
        const resultado = await db.query("SELECT id, nombre, email, edad FROM usuarios WHERE id = $1", [id])
        if (resultado.rows[0] === undefined) {
            res.status(404).send("usuario no encontrado")
            return
        }
        res.status(200).json(resultado.rows[0])
    } catch (error) {
        next(error)
    }
})

router.patch("/:id", soloPropietario, async (req: Request, res: Response, next: NextFunction) => {
    try {
        const datos = editarZod.safeParse(req.body)
        if (!datos.success) {
            res.status(400).send("campos invalidos")
            return
        }
        const { nombre, email, password, edad } = datos.data
        const passwordHasheado = password === undefined ? null : await bcrypt.hash(password, 10)
        // COALESCE: si el valor llega null, se queda el que ya estaba
        const resultado = await db.query(
            `UPDATE usuarios SET
                nombre = COALESCE($1, nombre),
                email = COALESCE($2, email),
                password = COALESCE($3, password),
                edad = COALESCE($4, edad)
             WHERE id = $5
             RETURNING id, nombre, email, edad`,
            [nombre ?? null, email ?? null, passwordHasheado, edad ?? null, Number(req.params.id)]
        )
        if (resultado.rows[0] === undefined) {
            res.status(404).send("usuario no encontrado")
            return
        }
        res.status(200).json(resultado.rows[0])
    } catch (error) {
        next(error)
    }
})

router.delete("/:id", soloPropietario, async (req: Request, res: Response, next: NextFunction) => {
    try {
        const eliminado = await db.query("DELETE FROM usuarios WHERE id = $1 RETURNING id", [Number(req.params.id)])
        if (eliminado.rows[0] === undefined) {
            res.status(404).send("usuario no encontrado")
            return
        }
        res.status(200).send("usuario eliminado")
    } catch (error) {
        next(error)
    }
})

export default router
