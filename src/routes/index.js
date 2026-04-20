const express = require('express')
const router = express.Router()

const { register, login } = require('../controllers/authController')
const { criar, listar, atualizar, deletar } = require('../controllers/todoController')
const autenticar = require('../middlewares/auth')

router.post('/auth/register', register)
router.post('/auth/login', login)

router.get('/todos', autenticar, listar)
router.post('/todos', autenticar, criar)
router.put('/todos/:id', autenticar, atualizar)
router.delete('/todos/:id', autenticar, deletar)

module.exports = router