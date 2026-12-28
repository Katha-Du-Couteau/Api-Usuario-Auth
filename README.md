# API de usuarios con autenticación JWT

## Cómo correrlo
1. `npm install`
2. Copia `.env.example` como `.env` y pon tus datos.
3. Crea la tabla con `schema.sql`. Si ya tienes una tabla `usuarios`, usa una base de datos nueva.
4. `npm run dev`

## Rutas
| Método | Ruta | Token | Qué hace |
|---|---|---|---|
| POST | /registro | No | Crea un usuario |
| POST | /login | No | Devuelve el token |
| GET | /usuarios | Sí | Lista usuarios |
| GET | /usuarios/:id | Sí | Muestra un usuario |
| PATCH | /usuarios/:id | Sí, el propio | Edita tu cuenta |
| DELETE | /usuarios/:id | Sí, el propio | Elimina tu cuenta |

En las rutas protegidas envía el header `Authorization: Bearer <token>`.
