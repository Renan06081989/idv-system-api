require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('../config/db');
const routes = require('./routes');
const errorHandler = require('./utils/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.use(errorHandler);

sequelize.authenticate()
  .then(() => console.log('Conectado ao PostgreSQL!'))
  .catch(err => console.error('Erro ao conectar ao banco:', err));

sequelize.sync()
  .then(() => {
    console.log('Tabelas sincronizadas com o banco!');
  })
  .catch(err => console.error('Erro ao sincronizar tabelas:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
