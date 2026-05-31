import { Router } from 'express'
import * as personajesController from '../controllers/personajes.controller.js'
import { authToken } from '../middlewares/personajes.middleware.js'

const router = Router()

router.get('/Personajes', authToken, personajesController.findAll)
router.get('/Personajes/:id', authToken, personajesController.findById)
router.post('/Personajes', authToken, personajesController.create)
router.put('/Personajes/:id', authToken, personajesController.updateById)
router.delete('/Personajes/:id', authToken,personajesController.deleteById)

export default router
