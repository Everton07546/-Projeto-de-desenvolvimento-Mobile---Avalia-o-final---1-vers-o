const router = require('express').Router();
const auth = require('../middlewares/auth');
const Agendamento = require('../models/Agendamento');


// ==========================
// CRIAR
// ==========================
router.post('/', auth, async (req, res) => {

    try {

        const ag = await Agendamento.create({

            userId: req.user.id,
            data: req.body.data,
            servico: req.body.servico,
            horario: req.body.horario

        });

        res.json(ag);

    } catch (e) {

        res.status(400).json({
            error: 'Erro ao agendar'
        });

    }

});


// ==========================
// LISTAR
// ==========================
router.get('/', auth, async (req, res) => {

    try {

        const lista = await Agendamento.find({
            userId: req.user.id
        });

        res.json(lista);

    } catch (err) {

        res.status(500).json({
            error: 'Erro ao buscar'
        });

    }

});


// ==========================
// EDITAR
// ==========================
router.put('/:id', auth, async (req, res) => {

    try {

        const atualizado =
            await Agendamento.findByIdAndUpdate(

                req.params.id,

                {
                    servico: req.body.servico,
                    data: req.body.data,
                    horario: req.body.horario
                },

                { new: true }

            );

        res.json(atualizado);

    } catch (err) {

        res.status(400).json({
            error: 'Erro ao atualizar'
        });

    }

});


// ==========================
// EXCLUIR
// ==========================
router.delete('/:id', auth, async (req, res) => {

    try {

        await Agendamento.findByIdAndDelete(
            req.params.id
        );

        res.json({
            msg: 'Agendamento removido'
        });

    } catch (err) {

        res.status(400).json({
            error: 'Erro ao excluir'
        });

    }

});

module.exports = router;