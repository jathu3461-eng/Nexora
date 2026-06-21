import { Request, Response } from 'express';
import { categories } from '../utils/mockData';

export const getCategories = (req: Request, res: Response) => {
  res.status(200).json({ categories });
};
