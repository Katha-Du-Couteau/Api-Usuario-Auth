import { Request, Response, NextFunction } from "express"

function manejadorDeErrores(error: Error & { code?: string; status?: number }, req: Request, res: Response, next: NextFunction) {
    
    if (error.code === "23505") {
        res.status(409).send("ese email ya esta registrado")
        return
    }
    
    if (error.status === 400) {
        res.status(400).send("peticion invalida")
        return
    }
    console.log("ha ocurrido un error: ", error.message)
    res.status(500).send("ocurrio un error interno")
}

export default manejadorDeErrores
