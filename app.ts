import "dotenv/config"
import express from "express"
import authRoutes from "./routes/auth.routes"
import usuariosRoutes from "./routes/usuarios.routes"
import manejadorDeErrores from "./middlewares/manejoErrores"

if (!process.env.JWT_SECRET_KEY) {
    throw new Error("falta JWT_SECRET_KEY en el archivo .env")
}

const app = express()
app.use(express.json())
app.use(authRoutes)
app.use("/usuarios", usuariosRoutes)


app.use(manejadorDeErrores)

app.listen(3005, () => {
    console.log("servidor corriendo en el puerto 3005")
})
