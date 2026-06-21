import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import BusinessModel from '../models/Business';

export const createBusiness = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(404).json({ error: 'User context missing.' });
      return;
    }

    const { name, category, description, logoUrl, services, country, city, address, phone, email, website } = req.body;

    const newBusiness = await BusinessModel.create({
      name,
      category,
      ownerId: req.user._id,
      description,
      logoUrl,
      services,
      country,
      city,
      address,
      phone,
      email,
      website,
      rating: 0,
      reviewCount: 0,
      isVerified: false,
      views: 0,
      leads: 0,
    });

    res.status(201).json({ message: 'Business created successfully.', business: newBusiness });
  } catch (error) {
    console.error('Error creating business:', error);
    res.status(500).json({ error: 'Internal server error creating business.' });
  }
};

export const getBusinesses = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, country, category } = req.query;

    const filterQuery: any = {};

    if (search) {
      filterQuery.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { services: { $in: [new RegExp(search as string, 'i')] } },
      ];
    }

    if (country && country !== 'ALL') {
      filterQuery.country = country;
    }

    if (category) {
      filterQuery.category = category;
    }

    const businesses = await BusinessModel.find(filterQuery).sort({ rating: -1 });
    res.status(200).json(businesses);
  } catch (error) {
    console.error('Error fetching businesses:', error);
    res.status(500).json({ error: 'Internal server error fetching businesses.' });
  }
};

export const getBusinessById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Fetch and increment views dynamically for dashboard analytics
    const business = await BusinessModel.findByIdAndUpdate(
      id,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!business) {
      res.status(404).json({ error: 'Business listing not found.' });
      return;
    }

    res.status(200).json(business);
  } catch (error) {
    console.error('Error fetching business by ID:', error);
    res.status(500).json({ error: 'Internal server error fetching business.' });
  }
};

export const incrementLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const business = await BusinessModel.findByIdAndUpdate(
      id,
      { $inc: { leads: 1 } },
      { new: true }
    );

    if (!business) {
      res.status(404).json({ error: 'Business listing not found.' });
      return;
    }

    res.status(200).json({ message: 'Lead recorded.', leads: business.leads });
  } catch (error) {
    console.error('Error recording business lead:', error);
    res.status(500).json({ error: 'Internal server error recording lead.' });
  }
};
