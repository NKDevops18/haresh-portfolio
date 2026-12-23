import { Router } from 'express';
import {
  createEducation,
  deleteEducation,
  listEducation,
  updateEducation,
} from '../controllers/educationController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', listEducation);
router.post('/', requireAdmin, createEducation);
router.put('/:id', requireAdmin, updateEducation);
router.delete('/:id', requireAdmin, deleteEducation);

export default router;
