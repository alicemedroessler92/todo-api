const { criarTodo, listarTodos, atualizarTodo, deletarTodo } = require('../services/todoService')

const criar = (req, res) => {
  const { title } = req.body
  if (!title) return res.status(400).json({ error: 'Título obrigatório' })

  const todo = criarTodo(title, req.userId)
  res.status(201).json(todo)
}

const listar = (req, res) => {
  const todos = listarTodos(req.userId)
  res.json(todos)
}

const atualizar = (req, res) => {
  const { title, done } = req.body
  const todo = atualizarTodo(req.params.id, req.userId, title, done)
  res.json(todo)
}

const deletar = (req, res) => {
  deletarTodo(req.params.id, req.userId)
  res.status(204).send()
}

module.exports = { criar, listar, atualizar, deletar }