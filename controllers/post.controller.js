import { Post, User } from '../models/index.js';
import { Op } from 'sequelize';

export const create = async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};



export const list = async (req, res) => {
  try {
    const { q, author, limit = 50, offset = 0 } = req.query;
    const posts = await Post.findAll({
      where: {
        ...(q ? { title: { [Op.like]: `%${q}%` } } : {}),
        ...(author ? { userId: author } : {})
      },
      include: { model: User, as: 'author', attributes: ['id', 'name', 'email'] },
      order: [['id', 'ASC']],
      limit: Number(limit),
      offset: Number(offset)
    });
    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const getById = async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: { model: User, as: 'author', attributes: ['id', 'name', 'email'] }
    });
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    res.json(post);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const update = async (req, res) => {
  try {
    const [count] = await Post.update(req.body, { where: { id: req.params.id } });
    if (!count) return res.status(404).json({ error: 'Post no encontrado' });
    const updated = await Post.findByPk(req.params.id);
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const remove = async (req, res) => {
  try {
    const count = await Post.destroy({ where: { id: req.params.id } });
    if (!count) return res.status(404).json({ error: 'Post no encontrado' });
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};


import { Tag } from '../models/index.js';

// establece los tags de un Post según el array de tagIds recibido
// path: PUT /api/posts/:id/tags
// router.put('/:id/tags', setTags);

export const setTags = async (req, res) => {
  try {
    const { id } = req.params;
    const { tagIds = [] } = req.body;
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    const tags = await Tag.findAll({ where: { id: tagIds } });
    await post.setTags(tags);
    const withTags = await Post.findByPk(id, { include: ['author', 'tags'] });
    res.json(withTags);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// router.post('/:id/tags', addTags);
// añade tags a un post id
export const addTags = async (req, res) => {
  try {
    const { id } = req.params;
    const { tagIds } = req.body;
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });

    const tags = await Tag.findAll({ where: { id: tagIds } });

    await post.addTags(tags); //funcion creada por sequelize! addModel
    
    const withTags = await Post.findByPk(id, { include: ['author', 'tags'] });
    res.json(withTags);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};


export const addTag = async (req, res) => {
  try {
    const { id } = req.params;
    const { tagIds = [] } = req.body;
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    const tags = await Tag.findAll({ where: { id: tagIds } });
    await post.addTags(tags); //funcion creada por sequelize! addModel
    const withTags = await Post.findByPk(id, { include: ['author', 'tags'] });
    res.json(withTags);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// elimina un tag de un post, recibe id y tagid por params
export const removeTag = async (req, res) => {
  try {
    const { id, tagId } = req.params;
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    const tag = await Tag.findByPk(tagId);
    if (!tag) return res.status(404).json({ error: 'Tag no encontrado' });
    await post.removeTag(tag);
    res.status(204).send();
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

// muestra posts que deben estar publicados en fecha facilitada
// espera fecha como query param en ?date=2025-08-10
// si no llega fecha, toma la de hoy
export const listPublishedOn = async (req, res) => {
  try {
    const { date } = req.query;    
    const D = date ? new Date(date) : Date.now();
    const posts = await Post.findAll({
      where: {
        publishedAt: { [Op.lte]: D },
        [Op.or]: [
          { expiresAt: null },
          { expiresAt: { [Op.gt]: D } }
        ]
      },
      include: ['author', 'tags'],
      order: [['publishedAt', 'DESC']]
    });
    res.json(posts);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
