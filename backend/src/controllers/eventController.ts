import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import EventModel from '../models/Event';

export const createEvent = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(404).json({ error: 'User context missing.' });
      return;
    }

    const { title, type, description, date, time, location, country, city, ticketPrice, link } = req.body;

    const newEvent = await EventModel.create({
      title,
      organizerName: req.user.fullName,
      organizerId: req.user._id,
      type,
      description,
      date,
      time,
      location,
      country,
      city,
      ticketPrice,
      link,
      attendeesCount: 0,
    });

    res.status(201).json({ message: 'Event created successfully.', event: newEvent });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ error: 'Internal server error creating event.' });
  }
};

export const getEvents = async (req: Request, res: Response): Promise<void> => {
  try {
    const { country, type } = req.query;

    const filterQuery: any = {};

    if (country && country !== 'ALL') {
      filterQuery.country = country;
    }

    if (type) {
      filterQuery.type = type;
    }

    const events = await EventModel.find(filterQuery).sort({ date: 1 });
    res.status(200).json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: 'Internal server error fetching events.' });
  }
};

export const attendEvent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const event = await EventModel.findByIdAndUpdate(
      id,
      { $inc: { attendeesCount: 1 } },
      { new: true }
    );

    if (!event) {
      res.status(404).json({ error: 'Event not found.' });
      return;
    }

    res.status(200).json({ message: 'RSVP recorded.', attendeesCount: event.attendeesCount });
  } catch (error) {
    console.error('Error registering event attendance:', error);
    res.status(500).json({ error: 'Internal server error recording RSVP.' });
  }
};
