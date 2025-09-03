const { Role } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      const { name } = req.body;
      const role = await Role.create({ name });
      res.status(201).json(role);
    } catch (err) {
      res.status(400).json({ error: 'Erro ao criar cargo', details: err.message });
    }
  },
  async list(req, res) {
    try {
      const roles = await Role.findAll();
      res.json(roles);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao listar cargos' });
    }
  },
  async getById(req, res) {
    try {
      const role = await Role.findByPk(req.params.id);
      if (!role) return res.status(404).json({ error: 'Cargo não encontrado' });
      res.json(role);
    } catch (err) {
      res.status(500).json({ error: 'Erro ao buscar cargo' });
    }
  },
  async update(req, res) {
    try {
      const { name } = req.body;
      const role = await Role.findByPk(req.params.id);
      if (!role) return res.status(404).json({ error: 'Cargo não encontrado' });
      if (name) role.name = name;
      await role.save();
      res.json(role);
    } catch (err) {
      res.status(400).json({ error: 'Erro ao atualizar cargo', details: err.message });
    }
  }
};
