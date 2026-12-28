import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

function validarToken(req: Request, res: Response, next: NextFunction) {
    const [tipo, token] = req.headers.authorization?.split(" ") ?? []
    if (tipo !== "Bearer" || !token) {
        res.status(401).send("token requerido")
        return
    }
    try {
        res.locals.usuario = jwt.verify(token, process.env.JWT_SECRET_KEY as string)
    } catch {
        res.status(401).send("token invalido o expirado")
        return
    }
    next()
}

export default validarToken
