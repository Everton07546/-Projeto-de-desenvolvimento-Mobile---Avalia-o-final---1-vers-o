const express = require('express');
const cors = require('cors');
const app = express();

// Middlewares globais
app.use(cors());
app.use(express.json());

// Importação das Rotas
const authRoutes = require('./routes/auth.routes');
const agendamentoRoutes = require('./routes/agendamento.routes');

// Definição dos caminhos (Prefixos)
app.use('/api/auth', authRoutes); // Aqui já tem Login, Cadastro e Update de Perfil
app.use('/api/agendamentos', agendamentoRoutes); // Aqui tem os Agendamentos

module.exports = app;