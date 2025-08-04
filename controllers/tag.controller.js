import { Tag, Post } from '../models/index.js';

export const create = async (req, res) => {
  try {
    const tag = await Tag.create(req.body);
    res.status(201).json(tag);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const list = async (_req, res) => {
  try {
    const tags = await Tag.findAll({ order: [['name', 'ASC']] });
    res.json(tags);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getById = async (req, res) => {
  try {
    const tag = await Tag.findByPk(req.params.id, { include: { model: Post, as: 'posts' } });
    if (!tag) return res.status(404).json({ error: 'Tag no encontrado' });
    res.json(tag);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const [count] = await Tag.update(req.body, { where: { id: req.params.id } });
    if (!count) return res.status(404).json({ error: 'Tag no encontrado' });
    const updated = await Tag.findByPk(req.params.id);
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    const count = await Tag.destroy({ where: { id: req.params.id } });
    if (!count) return res.status(404).json({ error: 'Tag no encontrado' });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const postsByTag = async (req, res) => {
  try {
    const tag = await Tag.findByPk(req.params.id);
    if (!tag) return res.status(404).json({ error: 'Tag no encontrado' });
    const posts = await tag.getPosts({ include: ['author', 'tags'] });
    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
