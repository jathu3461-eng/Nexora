import { Router } from 'express';
import { createEvent, getEvents, attendEvent } from '../controllers/eventController';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getEvents);
router.post('/:id/attend', attendEvent);

// Protected routes (Authorized users can post events)
router.post('/', requireAuth, createEvent);

export default router;
