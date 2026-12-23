import { Router } from 'express';
import { uploadPortrait } from '../controllers/uploadController.js';
import { requireAdmin } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = Router();

router.post('/portrait', requireAdmin, uploadImage.single('image'), uploadPortrait);

export default router;
