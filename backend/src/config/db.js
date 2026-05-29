const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Conectado com sucesso!');
    } catch (err) {
        console.error('❌ Erro ao conectar ao Banco:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB; // Exportando a função corretamente