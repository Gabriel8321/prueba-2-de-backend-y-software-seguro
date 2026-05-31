import * as sql from '../models/users.model.js'
import { jwtSign } from '../../util/auth/jwt.js'


export const register = (req, res) => sql.register(req.body)
  .then((result) => {
    if (result.code) {
      res.status(500).json({ status: false, code: 500, message: result })
      return
    }
    res.status(201).json({ status: true, code: 201, message: 'Usuario registrado con exito' })
    })
  .catch((error) => res.status(500).json({ status: false, code: 500, message: error.message }))
    
export const login = (req, res) => sql.login(req.body)
  .then((result) => {

    const token = jwtSign(result)

    res.status(200).json({ 
      status: true, 
      code: 200, 
      message: { token } 
    })
  })
  .catch((error) => {

    console.log(error)

    res.status(500).json({ 
      status: false, 
      code: 500, 
      message: error.message 
    })
  })