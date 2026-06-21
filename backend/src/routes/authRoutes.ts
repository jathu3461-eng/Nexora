import { Router } from 'express';
import { registerUser, loginUser } from '../controllers/authController';

const router = Router();

// Register new user (mock)
router.post('/register', registerUser);

// Login existing user (mock)
router.post('/login', loginUser);

export default router;
