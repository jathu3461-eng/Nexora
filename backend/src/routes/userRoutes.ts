import { Router } from 'express';
import { syncUser, updateProfile } from '../controllers/userController';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Sync user on login
router.post('/sync', requireAuth, syncUser);

// Update user details
router.put('/profile', requireAuth, updateProfile);

export default router;
