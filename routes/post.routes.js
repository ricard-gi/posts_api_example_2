import { Router } from 'express';
import { create, list, getById, update, remove, setTags, addTags, removeTag, listPublishedOn } from '../controllers/post.controller.js';

const router = Router();
router.get('/published', listPublishedOn);
router.post('/', create);
router.get('/', list);
router.get('/:id', getById);
router.put('/:id', update);
router.delete('/:id', remove);
router.put('/:id/tags', setTags);

router.post('/:id/tags', addTags);

router.delete('/:id/tags/:tagId', removeTag);

export default router;
