import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  firebaseUid: string;
  email: string;
  fullName: string;
  role: 'Student' | 'Business Owner' | 'Employer' | 'Freelancer' | 'Mentor' | 'Startup Founder' | 'Investor' | 'Volunteer';
  avatarUrl?: string;
  country: string;
  city: string;
  bio?: string;
  skills?: string[];
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      enum: [
        'Student',
        'Business Owner',
        'Employer',
        'Freelancer',
        'Mentor',
        'Startup Founder',
        'Investor',
        'Volunteer',
      ],
      index: true,
    },
    avatarUrl: {
      type: String,
    },
    country: {
      type: String,
      required: true,
      index: true,
    },
    city: {
      type: String,
      required: true,
      index: true,
    },
    bio: {
      type: String,
    },
    skills: {
      type: [String],
      default: [],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const UserModel = model<IUser>('User', UserSchema);
export default UserModel;
