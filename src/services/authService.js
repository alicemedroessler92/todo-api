const db = require('../database')
const bcrypt = require('bcrypt')

const registrarUsuario = async (name, email, password) => {
    const existe = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
    if(existe) throw new Error('Email já cadastrado')

        const hash = await bcrypt.hash(password, 10)

        const resultado = db.prepare(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'
        ).run(name, email, hash)
        
        return { id: resultado.lastInsertRowid, name, email}
    
}


const buscarUsuarioPorEmail = (email) => {
    return db.prepare('SELECT * FROM users WHERE email = ?').get(email)
}

module.exports = { registrarUsuario, buscarUsuarioPorEmail }