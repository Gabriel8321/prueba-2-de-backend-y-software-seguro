import bcrypt from 'bcrypt'

export const encryptPassword = async (ping) => {
    return await bcrypt.hash(ping.trim(), 10)
}

export const comparePassword = async (ping, hashedPassword) => {
    return await bcrypt.compare(
        ping.trim(),
        hashedPassword
    )
}