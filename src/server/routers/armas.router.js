import { Router } from 'express'
import * as armasController from '../controllers/armas.controller.js'

const router = Router()

router.get('/Armas', armasController.findAll)
router.get('/Armas/:id', armasController.findById)
router.post('/Armas', armasController.create)
router.put('/Armas/:id', armasController.updateById)
router.delete('/Armas/:id', armasController.deleteById)

export default router
