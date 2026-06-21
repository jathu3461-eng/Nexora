import { Router } from 'express';
import {
  createBusiness,
  getBusinesses,
  getBusinessById,
  incrementLeads,
} from '../controllers/businessController';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getBusinesses);
router.get('/:id', getBusinessById);

// Record business leads (clicks contact details)
router.post('/:id/leads', incrementLeads);

// Protected routes (Only Business Owners can create business profiles)
router.post('/', requireAuth, requireRole(['Business Owner']), createBusiness);

export default router;
