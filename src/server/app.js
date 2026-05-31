import express from 'express'
import cors from 'cors'

import { serverLog } from './middlewares/serverLog.middleware.js'
import { armasRouter, usersRouter, errors, personajesRouter } from './routers/index.js'

const app = express()
const PORT = process.env.PORT ?? 3_000

app.use(cors())
app.use(express.json())

app.use(serverLog)

app.use(usersRouter)
app.use(personajesRouter)
app.use(armasRouter)
app.use(errors)

app.listen(PORT, () => console.log('Server UP!!'))

export default app
