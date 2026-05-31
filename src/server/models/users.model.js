import db from '../database/db_connect.js'
import {encryptPassword, comparePassword } from '../../util/auth/bcrypt.js'

export const register = async ({ username, ping }) => {
    const hashedPassword = await encryptPassword(ping)
    return db('INSERT INTO Users (id, username, ping) VALUES (DEFAULT,$1,$2);', [username, hashedPassword] )
}

export const login = async ({ username, ping }) => {
    const result = await db('SELECT * FROM Users WHERE username = $1;', [username])

    if (result.length === 0) {
        throw new Error('Error')
    }
    
    const user = result[0]
    const isMatch = await comparePassword(ping,user.ping)
    
    if (!isMatch) {
        throw new Error('Contraseña incorrecta')
    }

    return {id: user.id, username: user.username }
}