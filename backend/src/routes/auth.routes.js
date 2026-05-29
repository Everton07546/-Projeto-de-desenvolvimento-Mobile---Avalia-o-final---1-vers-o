const router = require('express').Router();
const ctrl = require('../controllers/auth.controller');
const auth = require('../middlewares/auth'); // Necessário para proteger a rota de atualização
const User = require('../models/User'); // Necessário para manipular o banco diretamente aqui

// Rotas Públicas
router.post('/cadastro', ctrl.cadastro);
router.post('/login', ctrl.login);
router.post('/forgot', ctrl.forgotPassword);

// Rota Privada: Atualizar usuário
// O frontend chamará: http://localhost:3000/api/auth/:id
router.put('/:id', auth, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                nome: req.body.nome,
                telefone: req.body.telefone
            },
            { new: true } // Retorna o usuário já atualizado
        ).select('-senha'); // Esconde a senha por segurança

        if (!user) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }

        res.json(user);
    } catch (err) {
        res.status(400).json({ error: 'Erro ao atualizar usuário' });
    }
});

module.exports = router;