// src/routes/audit.js
import { Router } from 'express';
import auth, { requireRole } from '../middleware/auth.js';
import { getAll } from '../controllers/auditController.js';

const router = Router();
router.get('/', auth, requireRole('admin'), getAll);
export default router;