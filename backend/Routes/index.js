import { Router } from 'express';
import mongoose from 'mongoose';
import authRoutes from './auth.routes.js';
import contactRoutes from './contact.routes.js';

const router = Router();

router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
  });
});

router.use('/auth', authRoutes);
router.use('/contacts', contactRoutes);

export default router;