import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import UserModel from '../models/User';

export const syncUser = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.firebaseUser) {
      res.status(401).json({ error: 'Firebase authentication context missing.' });
      return;
    }

    const { uid, email } = req.firebaseUser;
    const { fullName, role, country, city, avatarUrl } = req.body;

    let user = await UserModel.findOne({ firebaseUid: uid });

    if (!user) {
      // Create user profile in DB on first-time login
      user = await UserModel.create({
        firebaseUid: uid,
        email: email || req.body.email,
        fullName: fullName || 'New User',
        role: role || 'Student',
        country: country || 'Global',
        city: city || 'Unknown',
        avatarUrl,
        isVerified: false,
      });
    }

    res.status(200).json({ message: 'User synced successfully.', user });
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ error: 'Internal server error during user synchronization.' });
  }
};

export const updateProfile = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(404).json({ error: 'User profile not found.' });
      return;
    }

    const { fullName, bio, skills, country, city, avatarUrl } = req.body;

    const updatedUser = await UserModel.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          ...(fullName && { fullName }),
          ...(bio && { bio }),
          ...(skills && { skills }),
          ...(country && { country }),
          ...(city && { city }),
          ...(avatarUrl && { avatarUrl }),
        },
      },
      { new: true }
    );

    res.status(200).json({ message: 'Profile updated successfully.', user: updatedUser });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Internal server error updating profile.' });
  }
};
