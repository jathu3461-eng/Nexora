import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import User from './models/User';
import Business from './models/Business';
import Job from './models/Job';
import Event from './models/Event';
import Accommodation from './models/Accommodation';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nexora';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Successfully connected to MongoDB Atlas.');

    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Business.deleteMany({}),
      Job.deleteMany({}),
      Event.deleteMany({}),
      Accommodation.deleteMany({}),
    ]);

    console.log('Seeding new data...');

    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. Generate 20 Users
    const roles = ['student', 'mentor', 'business', 'employer', 'freelancer', 'investor'];
    const usersData = Array.from({ length: 20 }).map((_, i) => ({
      fullName: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      password: hashedPassword,
      role: roles[i % roles.length],
      country: i % 2 === 0 ? 'UK' : 'Canada',
      city: i % 2 === 0 ? 'London' : 'Toronto',
      bio: `I am an ambitious ${roles[i % roles.length]} looking to connect and grow.`,
      skills: ['Networking', 'Leadership', 'Problem Solving'],
    }));
    const users = await User.insertMany(usersData);

    // 2. Generate 20 Businesses
    const businessCategories = ['Technology', 'Design', 'Marketing', 'Finance', 'Education', 'Real Estate', 'Consulting'];
    const businessesData = Array.from({ length: 20 }).map((_, i) => ({
      name: `Business Entity ${i + 1}`,
      category: businessCategories[i % businessCategories.length],
      description: `A fast-growing ${businessCategories[i % businessCategories.length]} company offering premium services globally.`,
      services: ['Consulting', 'B2B', 'Support', 'Strategy'],
      country: i % 2 === 0 ? 'UK' : 'Canada',
      city: i % 2 === 0 ? 'London' : 'Toronto',
      address: `${100 + i} Business Park Road`,
      phone: `+4470000000${i.toString().padStart(2, '0')}`,
      email: `contact@business${i + 1}.com`,
      website: `https://business${i + 1}.com`,
      views: Math.floor(Math.random() * 500),
      leads: Math.floor(Math.random() * 100),
      ownerId: users[i]._id,
      rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
    }));
    const businesses = await Business.insertMany(businessesData);

    // 3. Generate 20 Jobs
    const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];
    const jobsData = Array.from({ length: 20 }).map((_, i) => ({
      businessId: businesses[i]._id,
      title: i === 0 ? 'Customer Success Copywriter' : `${businessCategories[i % businessCategories.length]} Professional ${i + 1}`,
      companyName: businesses[i].name,
      employerId: users[i]._id,
      type: jobTypes[i % jobTypes.length],
      location: i % 3 === 0 ? 'Remote' : 'On-site',
      country: businesses[i].country,
      city: businesses[i].city,
      salary: `£${30000 + i * 5000} - £${40000 + i * 5000}`,
      description: `Looking for a highly skilled individual to join our ${businesses[i].category} team. Excellent growth opportunities.`,
      requirements: ['3+ years experience', 'Excellent English', 'Team player'],
      skillsRequired: ['Communication', 'Leadership', 'Industry Specific Tool'],
      applicantsCount: Math.floor(Math.random() * 20),
    }));
    const jobs = await Job.insertMany(jobsData);

    // 4. Generate 20 Events
    const eventCategories = ['Networking', 'Workshop', 'Cultural', 'Business', 'Tech'];
    const eventsData = Array.from({ length: 20 }).map((_, i) => ({
      title: `Global ${eventCategories[i % eventCategories.length]} Summit ${2026 + (i % 2)}`,
      organizerId: users[i]._id,
      description: `Join us for the premier ${eventCategories[i % eventCategories.length]} event of the year. Connect with industry leaders and peers.`,
      category: eventCategories[i % eventCategories.length],
      date: new Date(Date.now() + i * 86400000 * 5), // 5 days apart
      time: '18:00',
      location: `${businesses[i].city} Convention Center`,
      country: businesses[i].country,
      city: businesses[i].city,
      isVirtual: i % 4 === 0,
      meetingLink: i % 4 === 0 ? 'https://zoom.us/j/123456789' : '',
      attendeesCount: Math.floor(Math.random() * 200),
    }));
    const events = await Event.insertMany(eventsData);

    // 5. Generate 20 Accommodations
    const accTypes = ['Room', 'Apartment', 'House', 'Student Dorm'];
    const accData = Array.from({ length: 20 }).map((_, i) => ({
      title: `Beautiful ${accTypes[i % accTypes.length]} in ${businesses[i].city}`,
      hostId: users[i]._id,
      description: `Spacious and well-lit ${accTypes[i % accTypes.length]} available for rent. Perfect for students and professionals.`,
      type: accTypes[i % accTypes.length],
      pricePerMonth: 500 + i * 50,
      currency: businesses[i].country === 'UK' ? 'GBP' : 'CAD',
      location: `${businesses[i].city} Central District`,
      country: businesses[i].country,
      city: businesses[i].city,
      amenities: ['WiFi', 'Furnished', 'Washing Machine', 'Heating'],
      availableFrom: new Date(Date.now() + i * 86400000 * 2),
      isAvailable: true,
      views: Math.floor(Math.random() * 100),
    }));
    const accommodations = await Accommodation.insertMany(accData);

    console.log(`Data seeding completed successfully!`);
    console.log(`Inserted: 20 Users, 20 Businesses, 20 Jobs, 20 Events, 20 Accommodations.`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDatabase();
