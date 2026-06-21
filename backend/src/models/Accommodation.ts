import { Schema, model, Document } from 'mongoose';

export interface IAccommodation extends Document {
  title: string;
  type: 'Room' | 'Apartment' | 'House' | 'Shared';
  rentAmount: number;
  rentPeriod: 'monthly' | 'weekly';
  location: string;
  city: string;
  country: string;
  description: string;
  contactNumber: string;
  amenities: string[];
  postedBy: Schema.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AccommodationSchema = new Schema<IAccommodation>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['Room', 'Apartment', 'House', 'Shared'],
      index: true,
    },
    rentAmount: {
      type: Number,
      required: true,
      index: true,
    },
    rentPeriod: {
      type: String,
      required: true,
      enum: ['monthly', 'weekly'],
    },
    location: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
      index: true,
    },
    country: {
      type: String,
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    contactNumber: {
      type: String,
      required: true,
    },
    amenities: {
      type: [String],
      default: [],
    },
    postedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const AccommodationModel = model<IAccommodation>('Accommodation', AccommodationSchema);
export default AccommodationModel;
