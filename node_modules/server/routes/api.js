import express from 'express';
import authRoutes from './authRoutes.js';

const router = express.Router();

/**
 * @route   GET /api/status
 * @desc    Get portal backend api status health check
 * @access  Public
 */
router.get('/status', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SRMIST Research Management Portal API is operational',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// Auth Routes Namespace
router.use('/auth', authRoutes);

export default router;
