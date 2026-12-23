import { Router } from 'express';
import { login, logout, me } from '../controllers/authController.js';
import { requireAdmin } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// Public login only — NO public admin registration route exists
router.post('/login', authLimiter, login);
router.post('/logout', logout);
router.get('/me', requireAdmin, me);

export default router;
