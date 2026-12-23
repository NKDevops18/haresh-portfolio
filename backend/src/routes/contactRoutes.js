import { Router } from 'express';
import {
  deleteMessage,
  listMessages,
  submitMessage,
  updateMessageStatus,
} from '../controllers/contactController.js';
import { requireAdmin } from '../middleware/auth.js';
import { contactLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// Public contact form submission
router.post('/', contactLimiter, submitMessage);

// Protected admin message management
router.get('/messages', requireAdmin, listMessages);
router.patch('/messages/:id', requireAdmin, updateMessageStatus);
router.delete('/messages/:id', requireAdmin, deleteMessage);

export default router;
