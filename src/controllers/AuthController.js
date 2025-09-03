const { User, Role } = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

module.exports = {
  async login(req, res) {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ where: { email, active: true }, include: ['role'] });
      if (!user) return res.status(401).json({ error: 'Usuário ou senha inválidos' });
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return res.status(401).json({ error: 'Usuário ou senha inválidos' });
      const token = jwt.sign({ id: user.id, role: user.role.name }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role.name } });
    } catch (err) {
      res.status(500).json({ error: 'Erro ao autenticar' });
    }
  },
  logout(req, res) {
    res.json({ message: 'Logout realizado' });
  }
};
