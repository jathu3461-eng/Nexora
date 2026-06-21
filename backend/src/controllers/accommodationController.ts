import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import AccommodationModel from '../models/Accommodation';

export const createAccommodation = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(404).json({ error: 'User context missing.' });
      return;
    }

    const { title, type, rentAmount, rentPeriod, location, city, country, description, contactNumber, amenities } = req.body;

    const newAccommodation = await AccommodationModel.create({
      title,
      type,
      rentAmount,
      rentPeriod,
      location,
      city,
      country,
      description,
      contactNumber,
      amenities,
      postedBy: req.user._id,
    });

    res.status(201).json({ message: 'Accommodation listing posted.', accommodation: newAccommodation });
  } catch (error) {
    console.error('Error creating accommodation:', error);
    res.status(500).json({ error: 'Internal server error creating accommodation listing.' });
  }
};

export const getAccommodations = async (req: Request, res: Response): Promise<void> => {
  try {
    const { country, city, maxRent, type } = req.query;

    const filterQuery: any = {};

    if (country && country !== 'ALL') {
      filterQuery.country = country;
    }

    if (city) {
      filterQuery.city = { $regex: city as string, $options: 'i' };
    }

    if (type) {
      filterQuery.type = type;
    }

    if (maxRent) {
      filterQuery.rentAmount = { $lte: Number(maxRent) };
    }

    const accommodations = await AccommodationModel.find(filterQuery).sort({ createdAt: -1 });
    res.status(200).json(accommodations);
  } catch (error) {
    console.error('Error fetching accommodations:', error);
    res.status(500).json({ error: 'Internal server error fetching accommodations.' });
  }
};
