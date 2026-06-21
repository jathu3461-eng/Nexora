import { Schema, model, Document } from 'mongoose';

export interface IBusiness extends Document {
  name: string;
  category: string;
  ownerId: Schema.Types.ObjectId;
  description: string;
  logoUrl?: string;
  services: string[];
  country: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  views: number;
  leads: number;
  createdAt: Date;
  updatedAt: Date;
}

const BusinessSchema = new Schema<IBusiness>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    logoUrl: {
      type: String,
    },
    services: {
      type: [String],
      default: [],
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
    address: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    website: {
      type: String,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    leads: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const BusinessModel = model<IBusiness>('Business', BusinessSchema);
export default BusinessModel;
