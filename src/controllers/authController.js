const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { registrarUsuario, buscarUsuarioPorEmail } = require('../services/authService')

const register = async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' })
  }

  try {
    const usuario = await registrarUsuario(name, email, password)
    res.status(201).json(usuario)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
}

const login = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Email e senha são obrigatórios' })
  }

  const usuario = buscarUsuarioPorEmail(email)
  if (!usuario) {
    return res.status(401).json({ error: 'Email ou senha inválidos' })
  }

  const senhaCorreta = await bcrypt.compare(password, usuario.password)
  if (!senhaCorreta) {
    return res.status(401).json({ error: 'Email ou senha inválidos' })
  }

  const token = jwt.sign(
    { id: usuario.id, name: usuario.name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  res.json({ token })
}

module.exports = { register, login }