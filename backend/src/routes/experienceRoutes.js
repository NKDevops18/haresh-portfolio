import { Router } from 'express';
import {
  createExperience,
  deleteExperience,
  listExperience,
  updateExperience,
} from '../controllers/experienceController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', listExperience);
router.post('/', requireAdmin, createExperience);
router.put('/:id', requireAdmin, updateExperience);
router.delete('/:id', requireAdmin, deleteExperience);

export default router;
