import { Router } from 'express';
import {
  createJob,
  getJobs,
  getJobById,
  applyToJob,
} from '../controllers/jobController';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getJobs);
router.get('/:id', getJobById);

// Apply for a job vacancy
router.post('/:id/apply', applyToJob);

// Protected routes (Only Employers or Business Owners can post job vacancies)
router.post('/', requireAuth, requireRole(['Employer', 'Business Owner']), createJob);

export default router;
