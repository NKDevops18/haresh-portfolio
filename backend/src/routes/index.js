import { Router } from 'express';
import mongoose from 'mongoose';
import authRoutes from './authRoutes.js';
import contactRoutes from './contactRoutes.js';
import educationRoutes from './educationRoutes.js';
import experienceRoutes from './experienceRoutes.js';
import profileRoutes from './profileRoutes.js';
import skillRoutes from './skillRoutes.js';
import uploadRoutes from './uploadRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  res.status(dbState === 1 ? 200 : 503).json({
    success: dbState === 1,
    service: 'haresh-j-portfolio-api',
    database: dbStatusMap[dbState] || 'unknown',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/skills', skillRoutes);
router.use('/education', educationRoutes);
router.use('/experience', experienceRoutes);
router.use('/contact', contactRoutes);
router.use('/upload', uploadRoutes);

export default router;
