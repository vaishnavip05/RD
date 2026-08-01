import express from 'express';
import { loginUser, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public login route
router.post('/login', loginUser);

// Protected user verification route
router.get('/me', protect, getMe);

export default router;
