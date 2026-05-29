const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // Pega o token enviado pelo Ionic no cabeçalho (Header)
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Acesso negado. Token não fornecido.' });
    }

    try {
        // Verifica se o segredo do token bate com o do seu .env
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Salva o ID do usuário na requisição
        next(); // Deixa passar para o controller
    } catch (err) {
        res.status(401).json({ error: 'Token inválido ou expirado.' });
    }
};