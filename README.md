 
#  BarberShop App - Sistema de Agendamento
Sistema completo de agendamento desenvolvido com Ionic + Angular no Frontend e Node.js + Express + MongoDB no Backend.

---

# Tecnologias Utilizadas

## Frontend

* Ionic
* Angular
* TypeScript
* HTML
* SCSS

## Backend

* Node.js
* Express
* MongoDB
* Mongoose
* JWT
* Bcrypt

## Versionamento

* Git
* GitHub: https://github.com/Everton07546/-Projeto-de-desenvolvimento-Mobile---Avalia-o-final---1-vers-o.git

---

# Funcionalidades

* Cadastro de usuários
* Login com autenticação JWT
* Atualização de perfil
* Criação de agendamentos
* Edição de agendamentos
* Exclusão de agendamentos
* Persistência de dados no MongoDB
* Proteção de rotas com Token

---

# Requisitos

Antes de executar o projeto é necessário possuir instalado:

* Node.js
* npm
* MongoDB Atlas ou MongoDB local
* Ionic CLI

---

# Instalação do Frontend

## Instalar dependências

```bash
npm install
```

## Executar o projeto

```bash
ionic serve
```

Frontend disponível em:

```bash
http://localhost:8100
```

---

# Instalação do Backend

## Instalar dependências

```bash
npm install
```

## Dependências utilizadas

```bash
npm install express mongoose cors dotenv bcryptjs jsonwebtoken
npm install --save-dev nodemon
```

---

# Configuração do Ambiente

Criar um arquivo `.env` na raiz do backend:

```env
PORT=3000

MONGO_URI=sua_string_do_mongodb

JWT_SECRET=segredo_super_secreto
```

---

# Inicialização do Backend

## Executar servidor

```bash
npm run dev
```

ou

```bash
npm start
```

Servidor disponível em:

```bash
http://localhost:3000
```

---

# Estrutura do Projeto

## Backend

```bash
src/
 ├── config/
 ├── controllers/
 ├── middlewares/
 ├── models/
 ├── routes/
 └── app.js
```

## Frontend

```bash
src/app/
 ├── agendamento/
 ├── cadastro/
 ├── login/
 ├── meus-agendamentos/
 ├── perfil/
 └── services/
```

---

# Segurança Implementada

* Senhas criptografadas com Bcrypt
* Autenticação JWT
* Rotas protegidas por middleware
* Remoção da senha no retorno JSON

---

# Observações Importantes

* O MongoDB precisa estar ativo.
* O backend deve ser iniciado antes do frontend.
* Verifique se a porta 3000 está livre.
* Para dispositivos físicos, substituir `localhost` pelo IP da máquina.

---

# Scripts do package.json

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

---

# Autor


Aeverton Santos Oliveira 
Carlos Henrique Santos 
Jonatas de Jesus Souza 
Maciel Lopes Francisco 
Marcio Vinicius da Silva  

# Telas do Sistema

## Login

<img width="300" src="www/assets/icon/Captura de tela 01.png">

## Cadastro

<img width="300" src="www/assets/icon/Captura de tela 02.png">

## Agendamentos

<img width="300" src="www/assets/icon/Captura de tela .png">
<img width="300" src="www/assets/icon/Captura de tela 04.png">
<img width="300" src="www/assets/icon/Captura de tela 05.png">

## Perfil

<img width="300" src="www/assets/icon/Captura de tela 06.png">
<img width="300" src="www/assets/icon/Captura de tela 07.png">

# Licença

# Projeto acadêmico desenvolvido para fins educacionais.
