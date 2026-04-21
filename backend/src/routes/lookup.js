// src/routes/lookup.js
import { Router } from 'express';
import { getBarangays, getCropTypes } from '../controllers/lookupController.js';

const router = Router();
router.get('/barangays',   getBarangays);
router.get('/crop-types',  getCropTypes);
export default router;