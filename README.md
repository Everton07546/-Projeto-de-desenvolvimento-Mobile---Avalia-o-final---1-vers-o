 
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

<img width="469" height="643" alt="image" src="https://github.com/user-attachments/assets/a183fc09-b8f1-487b-9125-f191742bc47f" />


## Cadastro

<img width="458" height="772" alt="image" src="https://github.com/user-attachments/assets/cd285b82-7e85-4e27-971f-e810d6eb4e84" />


## Agendamentos

<img width="472" height="516" alt="image" src="https://github.com/user-attachments/assets/12aab4e7-60ec-49d2-8c58-ce1c62370c0c" />

<img width="480" height="546" alt="image" src="https://github.com/user-attachments/assets/a717d095-abf4-48ad-904d-a0edfc8f371d" />

<img width="481" height="594" alt="image" src="https://github.com/user-attachments/assets/63d6aead-0a53-452c-8d37-43b940d03163" />




## Perfil

<img width="472" height="783" alt="image" src="https://github.com/user-attachments/assets/f13634ed-04b3-46f4-9e43-94e3e388618f" />

<img width="454" height="853" alt="image" src="https://github.com/user-attachments/assets/e2393df5-4f8c-4fc0-bba5-386d7f5cfd1c" />



# Licença

# Projeto acadêmico desenvolvido para fins educacionais.
