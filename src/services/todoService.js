const db = require('../database')

const criarTodo = (title, user_id) => {
  const resultado = db.prepare(
    'INSERT INTO todos (title, user_id) VALUES (?, ?)'
  ).run(title, user_id)

  return db.prepare('SELECT * FROM todos WHERE id = ?').get(resultado.lastInsertRowid)
}

const listarTodos = (user_id) => {
  return db.prepare('SELECT * FROM todos WHERE user_id = ?').all(user_id)
}

const atualizarTodo = (id, user_id, title, done) => {
  db.prepare(
    'UPDATE todos SET title = ?, done = ? WHERE id = ? AND user_id = ?'
  ).run(title, done, id, user_id)

  return db.prepare('SELECT * FROM todos WHERE id = ?').get(id)
}

const deletarTodo = (id, user_id) => {
  db.prepare('DELETE FROM todos WHERE id = ? AND user_id = ?').run(id, user_id)
}

module.exports = { criarTodo, listarTodos, atualizarTodo, deletarTodo }