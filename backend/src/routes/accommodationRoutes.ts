import { Router } from 'express';
import { createAccommodation, getAccommodations } from '../controllers/accommodationController';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getAccommodations);

// Protected routes (Authorized users can post accommodation listings)
router.post('/', requireAuth, createAccommodation);

export default router;
