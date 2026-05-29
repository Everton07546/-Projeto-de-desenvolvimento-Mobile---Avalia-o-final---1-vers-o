const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.cadastro = async (req, res) => {
    try {
        const { nome, email, senha, telefone } = req.body;
        const hash = await bcrypt.hash(senha, 10);
        const user = await User.create({ nome, email, senha: hash, telefone });
        res.status(201).json(user);
    } catch (e) { 
        res.status(400).json({ error: 'Email já existe ou erro nos dados' }); 
    }
};

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;
        const user = await User.findOne({ email });
        
        if (!user || !(await bcrypt.compare(senha, user.senha))) {
            return res.status(401).json({ error: 'Credenciais inválidas' });
        }
        
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        
        // O campo 'id' aparecerá automaticamente aqui devido ao toJSON no Model
        res.json({ user, token });
    } catch (e) {
        res.status(500).json({ error: 'Erro no servidor' });
    }
};

exports.forgotPassword = async (req, res) => {
    res.json({ msg: 'Se o email existir, um link de recuperação foi enviado.' });
};