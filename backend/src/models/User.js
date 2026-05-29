const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    senha: { type: String, required: true },
    telefone: String
}, { timestamps: true });

// IMPLEMENTAÇÃO AQUI:
UserSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;    // Transforma _id em id
        delete ret.senha;  // SEGURANÇA: Não envia a senha no JSON
    }
});

module.exports = mongoose.model('User', UserSchema);