import { Router } from 'express';
import { login, register, initSignup, completeSignup, updateProfile, forgotPassword, resetPassword } from '../controllers/authController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

router.post('/login', login);
router.post('/signup-init', initSignup);
router.post('/signup-complete', completeSignup);
router.put('/profile', authenticate, updateProfile);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
// router.post('/register', register); // Deprecated

export default router;



