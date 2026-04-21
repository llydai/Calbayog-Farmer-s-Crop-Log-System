// src/routes/crops.js
import { Router } from 'express';
import auth from '../middleware/auth.js';
import { getAll, getOne, create, toggleStatus, remove } from '../controllers/cropController.js';

const router = Router();
router.use(auth);
router.get('/',              getAll);
router.get('/:id',           getOne);
router.post('/',             create);
router.patch('/:id/toggle',  toggleStatus);
router.delete('/:id',        remove);
export default router;