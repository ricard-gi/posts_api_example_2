import { Router } from 'express';
import { create, list, getById, update, remove, postsByTag } from '../controllers/tag.controller.js';

const router = Router();
router.post('/', create);
router.get('/', list);
router.get('/:id', getById);
router.put('/:id', update);
router.delete('/:id', remove);
router.get('/:id/posts', postsByTag);

export default router;
