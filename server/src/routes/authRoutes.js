import express from 'express';
import { login, signup, logout, getMe, refreshSession, updateProfile } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { loginSchema, profileUpdateSchema, signupSchema } from '../validators/authValidator.js';

const router = express.Router();

router.post('/signup', validate({ body: signupSchema }), signup);
router.post('/login', validate({ body: loginSchema }), login);
router.post('/refresh', refreshSession);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.patch('/me', protect, validate({ body: profileUpdateSchema }), updateProfile);

export default router;

