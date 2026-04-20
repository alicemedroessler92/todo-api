# ✅ Todo API

API REST de lista de tarefas com autenticação JWT. Cada usuário tem seu próprio login e visualiza apenas suas tarefas.

## 🛠 Tecnologias

- Node.js
- Express
- SQLite (better-sqlite3)
- JWT (jsonwebtoken)
- Bcrypt

## 📌 Funcionalidades

- Cadastro e login de usuários
- Senha criptografada com bcrypt
- Autenticação via token JWT
- CRUD completo de tarefas por usuário

## ▶️ Como rodar

```bash
git clone https://github.com/alicemedroessler92/todo-api.git
cd todo-api
npm install
node server.js
```

## 🔗 Endpoints

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| POST | /auth/register | Cadastrar usuário | Não |
| POST | /auth/login | Fazer login | Não |
| GET | /todos | Listar tarefas | Sim |
| POST | /todos | Criar tarefa | Sim |
| PUT | /todos/:id | Atualizar tarefa | Sim |
| DELETE | /todos/:id | Deletar tarefa | Sim |

## 👩‍💻 Autora

Feito por **Alice Medroessler** — [GitHub](https://github.com/alicemedroessler92)
