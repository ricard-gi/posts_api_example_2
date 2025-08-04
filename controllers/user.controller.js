import { User, Post } from '../models/index.js';
import { Op } from 'sequelize';

export const create = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const list = async (req, res) => {
  try {
    const { q, limit = 50, offset = 0 } = req.query;
    const users = await User.findAll({
      where: q ? { name: { [Op.like]: `%${q}%` } } : undefined,
      include: { model: Post, as: 'posts' },
      order: [['id', 'ASC']],
      limit: Number(limit),
      offset: Number(offset)
    });
    res.json(users);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: { model: Post, as: 'posts' }
    });
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const [count] = await User.update(req.body, { where: { id: req.params.id } });
    if (!count) return res.status(404).json({ error: 'Usuario no encontrado' });
    const updated = await User.findByPk(req.params.id);
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    const count = await User.destroy({ where: { id: req.params.id } });
    if (!count) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
