import { Router } from 'express';
import { getCategories } from '../controllers/categoryController';

const router = Router();

// GET /api/categories - returns list of categories (mock data)
router.get('/', getCategories);

export default router;
