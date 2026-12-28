import z from "zod"

export const registroZod = z.object({
    nombre: z.string().min(1, "necesita ingresar su nombre"),
    email: z.string().email("email invalido, ingrese un email"),
    password: z.string().min(1, "escriba una contrasena"),
    edad: z.number().int().min(18, "necesita ser mayor de 18").optional()
})

export const loginZod = z.object({
    email: z.string().email("credenciales invalidas"),
    password: z.string().min(1, "credenciales invalidas")
})

// mismos campos del registro, pero todos opcionales
export const editarZod = registroZod.partial()
