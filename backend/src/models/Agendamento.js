const mongoose = require('mongoose');

const AgendamentoSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    data: {
        type: Date,
        required: true
    },
    horario: {
        type: String,
        required: true
    },
    servico: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: 'Pendente'
    }
}, { timestamps: true });

// IMPLEMENTAÇÃO AQUI:
AgendamentoSchema.set('toJSON', {
    virtuals: true,  // Cria o campo 'id' automaticamente baseado no '_id'
    versionKey: false, // Remove o campo '__v'
    transform: function (doc, ret) {
        delete ret._id; // Remove o '_id' visualmente do resultado
    }
});

module.exports = mongoose.model('Agendamento', AgendamentoSchema);