# IPDV System

API para cadastro e gerenciamento de usuários e cargos, desenvolvida em Node.js, Express, Sequelize e PostgreSQL.

## 🚀 Funcionalidades

- Cadastro de usuário
- Cadastro de cargo
- Vincular usuário ao cargo
- Listar usuários por cargo
- Atualizar dados de usuário e cargo
- Desativar usuário
- Autenticação JWT (login/logout, expiração de 60 minutos)

## 💻 Tecnologias

- Node.js
- Express
- Sequelize
- PostgreSQL
- JWT
- Axios (front-end)
- Vue 3 + Vuetify (front-end)

## ⚙️ Instalação

```bash
npm install
npm run dev
```

## 🌐 Acesso à Aplicação

Após iniciar o projeto, acesse a API em:
```
http://localhost:3000
```

## 📝 Endpoints

| Método | Rota                       | Descrição                        | curl exemplo                                      |
|--------|----------------------------|----------------------------------|---------------------------------------------------|
| POST   | /api/auth/login            | Login e geração de token JWT     | curl -X POST http://localhost:3000/api/auth/login |
| POST   | /api/users                 | Criar novo usuário               | curl -X POST http://localhost:3000/api/users      |
| GET    | /api/users                 | Listar todos os usuários         | curl http://localhost:3000/api/users              |
| GET    | /api/users/:id             | Buscar usuário por ID            | curl http://localhost:3000/api/users/1            |
| PUT    | /api/users/:id             | Editar usuário                   | curl -X PUT http://localhost:3000/api/users/1     |
| PATCH  | /api/users/:id/deactivate  | Desativar usuário                | curl -X PATCH http://localhost:3000/api/users/1/deactivate |
| POST   | /api/roles                 | Criar novo cargo                 | curl -X POST http://localhost:3000/api/roles      |
| GET    | /api/roles                 | Listar todos os cargos           | curl http://localhost:3000/api/roles              |
| GET    | /api/roles/:id             | Buscar cargo por ID              | curl http://localhost:3000/api/roles/1            |
| PUT    | /api/roles/:id             | Editar cargo                     | curl -X PUT http://localhost:3000/api/roles/1     |

> As rotas protegidas exigem o header:  
> `Authorization: Bearer TOKEN`

## 🗄️ SQL para criação das tabelas

Veja o arquivo `schema.sql` para o script completo de criação das tabelas.

## 📹 Vídeo Demonstrativo

[Link do vídeo demonstrativo](https://youtu.be/ZRTe25ZmjsQ)