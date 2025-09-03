const { User, Role } = require('../models');
const bcrypt = require('bcryptjs');

module.exports = {
  async create(req, res) {
    try {
      const { name, email, password, roleId } = req.body;
      const hash = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hash, roleId });
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: 'Erro ao criar usuário', details: err.message });
    }
  },
  async list(req, res) {
    try {
      const users = await User.findAll({ include: ['role'] });
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao listar usuários' });
    }
  },
  async getById(req, res) {
    try {
      const user = await User.findByPk(req.params.id, { include: ['role'] });
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar usuário' });
    }
  },
  async update(req, res) {
    try {
      const { name, email, password, roleId } = req.body;
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
      if (password) user.password = await bcrypt.hash(password, 10);
      if (name) user.name = name;
      if (email) user.email = email;
      if (roleId) user.roleId = roleId;
      await user.save();
      res.json(user);
    } catch (err) {
      res.status(400).json({ error: 'Erro ao atualizar usuário', details: err.message });
    }
  },
  async deactivate(req, res) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
      user.active = false;
      await user.save();
      res.json({ message: 'Usuário desativado' });
    } catch (err) {
      res.status(400).json({ error: 'Erro ao desativar usuário', details: err.message });
    }
  }
};
