import { Router, Request, Response, NextFunction } from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import db from "../db"
import { registroZod, loginZod } from "../schemas"

const router = Router()

router.post("/registro", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const datos = registroZod.safeParse(req.body)
        if (!datos.success) {
            res.status(400).send("error al crear el usuario")
            return
        }
        const { nombre, email, password, edad } = datos.data
        const passwordHasheado = await bcrypt.hash(password, 10)
        const nuevo = await db.query(
            "INSERT INTO usuarios(nombre, email, password, edad) VALUES($1, $2, $3, $4) RETURNING id, nombre, email, edad",
            [nombre, email, passwordHasheado, edad ?? null]
        )
        res.status(201).json(nuevo.rows[0])
    } catch (error) {
        next(error)
    }
})

router.post("/login", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const datos = loginZod.safeParse(req.body)
        if (!datos.success) {
            res.status(400).send("error al ingresar su cuenta")
            return
        }
        const { email, password } = datos.data
        const resultado = await db.query("SELECT * FROM usuarios WHERE email = $1", [email])
        const usuario = resultado.rows[0]
        if (usuario === undefined || !(await bcrypt.compare(password, usuario.password))) {
            res.status(401).send("credenciales invalidas")
            return
        }
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email },
            process.env.JWT_SECRET_KEY as string,
            { expiresIn: "1h" }
        )
        res.status(200).json({ token })
    } catch (error) {
        next(error)
    }
})

export default router
