import { Request, Response } from 'express';
import UserModel from '../models/User';
import { users } from '../utils/mockData';

// Simple token generator (base64 of user id)
const generateToken = (userId: string) => Buffer.from(userId).toString('base64');

// Map raw lowercase role names to DB enum values
const mapRole = (role: string): string => {
  const mapping: Record<string, string> = {
    'student': 'Student',
    'business': 'Business Owner',
    'employer': 'Employer',
    'freelancer': 'Freelancer',
    'mentor': 'Mentor',
    'startup': 'Startup Founder',
    'investor': 'Investor',
    'volunteer': 'Volunteer'
  };
  return mapping[role.toLowerCase()] || 'Student';
};

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const exists = await UserModel.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const firebaseUid = `mock-${Date.now()}`;
    const newUser = await UserModel.create({
      firebaseUid,
      email: email.toLowerCase(),
      fullName: name,
      role: mapRole(role),
      country: req.body.country || 'Global',
      city: req.body.city || 'Unknown',
      isVerified: false,
    });

    const token = generateToken(newUser._id.toString());
    return res.status(201).json({ token, user: { id: newUser._id, name: newUser.fullName, email: newUser.email, role: newUser.role } });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ message: 'Server error during registration' });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }

    let user = await UserModel.findOne({ email: email.toLowerCase() });
    
    // Migration fallback for local testing with mock credentials
    if (!user) {
      const mockUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (mockUser) {
        user = await UserModel.create({
          firebaseUid: `mock-${mockUser.id}`,
          email: mockUser.email.toLowerCase(),
          fullName: mockUser.name,
          role: mapRole(mockUser.role),
          country: 'Global',
          city: 'Unknown',
          isVerified: true,
        });
      }
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id.toString());
    return res.status(200).json({ token, user: { id: user._id, name: user.fullName, email: user.email, role: user.role } });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Server error during login' });
  }
};
