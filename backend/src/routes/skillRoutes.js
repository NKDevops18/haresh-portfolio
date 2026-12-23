import { Router } from 'express';
import { createSkill, deleteSkill, listSkills, updateSkill } from '../controllers/skillController.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', listSkills);
router.post('/', requireAdmin, createSkill);
router.put('/:id', requireAdmin, updateSkill);
router.delete('/:id', requireAdmin, deleteSkill);

export default router;
