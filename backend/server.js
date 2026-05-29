require('dotenv').config(); // Carrega as variáveis do arquivo .env
const app = require('./src/app');
const connectDB = require('./src/config/db');

// Tenta conectar ao banco de dados antes de subir o servidor
const start = async () => {
    try {
        await connectDB();
        
        const PORT = process.env.PORT || 3000;
        
        app.listen(PORT, () => {
            console.log(`------------------------------------------`);
            console.log(`Servidor rodando na porta ${PORT}`);
            console.log(`Banco de dados MongoDB conectado!`);
            console.log(`------------------------------------------`);
        });
    } catch (error) {
        console.error('❌ Erro crítico ao iniciar o servidor:', error);
        process.exit(1);
    }
};

start();


