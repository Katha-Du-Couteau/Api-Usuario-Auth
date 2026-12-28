import { Request, Response, NextFunction } from "express"


function soloPropietario(req: Request, res: Response, next: NextFunction) {
    if (res.locals.usuario.id !== Number(req.params.id)) {
        res.status(403).send("no tienes permiso sobre este usuario")
        return
    }
    next()
}

export default soloPropietario
