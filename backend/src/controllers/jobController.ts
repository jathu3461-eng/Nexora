import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import JobModel from '../models/Job';

export const createJob = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(404).json({ error: 'User context missing.' });
      return;
    }

    const { title, companyName, businessId, type, location, country, city, salary, description, requirements, skillsRequired } = req.body;

    const newJob = await JobModel.create({
      title,
      companyName,
      businessId,
      employerId: req.user._id,
      type,
      location,
      country,
      city,
      salary,
      description,
      requirements,
      skillsRequired,
      applicantsCount: 0,
    });

    res.status(201).json({ message: 'Job vacancy posted successfully.', job: newJob });
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ error: 'Internal server error creating job.' });
  }
};

export const getJobs = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, country, type } = req.query;

    const filterQuery: any = {};

    if (search) {
      // Split the search string into individual words to allow partial/fuzzy matches
      // e.g., "copy weiting" -> ["copy", "weiting"]. "copy" will match "Copywriter"
      const searchWords = (search as string).split(' ').filter(w => w.trim().length > 2);
      
      if (searchWords.length > 0) {
        const regexArray = searchWords.map(word => new RegExp(word, 'i'));
        
        filterQuery.$or = [
          { title: { $in: regexArray } },
          { companyName: { $in: regexArray } },
          { description: { $in: regexArray } },
          { skillsRequired: { $in: regexArray } },
        ];
      } else {
        filterQuery.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ];
      }
    }

    if (country && country !== 'ALL') {
      filterQuery.country = country;
    }

    if (type) {
      filterQuery.type = type;
    }

    const jobs = await JobModel.find(filterQuery).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ error: 'Internal server error fetching jobs.' });
  }
};

export const getJobById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const job = await JobModel.findById(id);

    if (!job) {
      res.status(404).json({ error: 'Job vacancy not found.' });
      return;
    }

    res.status(200).json(job);
  } catch (error) {
    console.error('Error fetching job by ID:', error);
    res.status(500).json({ error: 'Internal server error fetching job.' });
  }
};

export const applyToJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const job = await JobModel.findByIdAndUpdate(
      id,
      { $inc: { applicantsCount: 1 } },
      { new: true }
    );

    if (!job) {
      res.status(404).json({ error: 'Job vacancy not found.' });
      return;
    }

    res.status(200).json({ message: 'Application submitted successfully.', applicantsCount: job.applicantsCount });
  } catch (error) {
    console.error('Error applying to job:', error);
    res.status(500).json({ error: 'Internal server error applying to job.' });
  }
};
