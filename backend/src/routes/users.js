// src/routes/users.js
import { Router } from 'express';
import auth, { requireRole } from '../middleware/auth.js';
import { getAll, getOne, create, update, remove } from '../controllers/userController.js';

const router = Router();
router.use(auth);

router.get('/',    getAll);
router.get('/:id', getOne);

router.post(
  '/',
  (req, res, next) => {
    if (['admin', 'farm-manager', 'farmer', 'encoder', 'at'].includes(req.user.role)) {
      return next();
    }
    return res.status(403).json({ error: 'Access denied.' });
  },
  create
);

router.patch('/:id',  update);
router.delete('/:id', requireRole('admin'), remove);
export default router;