import { Request, Response, NextFunction } from 'express';
import admin from 'firebase-admin';
import UserModel, { IUser } from '../models/User';

// Extend Express Request type definitions to include user payloads
export interface AuthenticatedRequest extends Request {
  user?: IUser;
  firebaseUser?: admin.auth.DecodedIdToken;
}

// Initialize Firebase Admin (safe fallback if credentials aren't set in env)
try {
  if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
      projectId: process.env.FIREBASE_PROJECT_ID,
    });
    console.log('Firebase Admin SDK initialized successfully.');
  } else {
    console.warn('Firebase config missing. Running auth middleware in development mock mode.');
  }
} catch (error) {
  console.error('Failed to initialize Firebase Admin SDK:', error);
}

export const requireAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authorization header missing or invalid format.' });
      return;
    }

    const token = authHeader.split('Bearer ')[1];

    // Development Mock Bypass Mode
    if (process.env.NODE_ENV !== 'production') {
      if (token === 'mock-jwt-token') {
        let mockUser = await UserModel.findOne({ email: 'jathushan@nexora.global' });
        if (!mockUser) {
          // Create mock user if it doesn't exist to ease local API verification
          mockUser = await UserModel.create({
            firebaseUid: 'usr-001',
            email: 'jathushan@nexora.global',
            fullName: 'Jathushan Vignesh',
            role: 'Student',
            country: 'UK',
            city: 'London',
            bio: 'UCL student. Passionate about AI & Full Stack web dev.',
            skills: ['React Native', 'TypeScript', 'Node.js', 'Python'],
            isVerified: true,
          });
        }
        req.user = mockUser;
        req.firebaseUser = { uid: 'usr-001', email: 'jathushan@nexora.global' } as any;
        next();
        return;
      }

      // Check if token is a base64 encoded MongoDB ObjectId
      try {
        const decoded = Buffer.from(token, 'base64').toString('utf8');
        if (decoded.length === 24 && /^[0-9a-fA-F]{24}$/.test(decoded)) {
          const user = await UserModel.findById(decoded);
          if (user) {
            req.user = user;
            req.firebaseUser = { uid: user.firebaseUid, email: user.email } as any;
            next();
            return;
          }
        }
      } catch (e) {
        // Ignore and proceed
      }
    }

    // Verify actual Firebase Token
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.firebaseUser = decodedToken;

    // Fetch user profile from MongoDB
    const user = await UserModel.findOne({ firebaseUid: decodedToken.uid });
    if (user) {
      req.user = user;
    }

    next();
  } catch (error) {
    console.error('Authentication verification failed:', error);
    res.status(401).json({ error: 'Unauthorized access. Token validation failed.' });
  }
};

export const requireRole = (roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(403).json({ error: 'Access forbidden. User profile not found.' });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ error: 'Access forbidden. Insufficient permissions for this role.' });
      return;
    }

    next();
  };
};
