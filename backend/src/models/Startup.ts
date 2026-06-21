import { Schema, model, Document } from 'mongoose';

export interface IStartup extends Document {
  name: string;
  founderId: Schema.Types.ObjectId;
  pitchDeckUrl?: string;
  oneLiner: string;
  description: string;
  industry: string;
  stage: 'Idea' | 'MVP' | 'Pre-seed' | 'Seed' | 'Series A';
  fundingGoal?: number;
  fundingRaised?: number;
  coFounderPreferences?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const StartupSchema = new Schema<IStartup>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    founderId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    pitchDeckUrl: {
      type: String,
    },
    oneLiner: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    industry: {
      type: String,
      required: true,
      index: true,
    },
    stage: {
      type: String,
      required: true,
      enum: ['Idea', 'MVP', 'Pre-seed', 'Seed', 'Series A'],
      index: true,
    },
    fundingGoal: {
      type: Number,
      default: 0,
    },
    fundingRaised: {
      type: Number,
      default: 0,
    },
    coFounderPreferences: {
      type: String,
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

export const StartupModel = model<IStartup>('Startup', StartupSchema);
export default StartupModel;
