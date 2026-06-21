import { Schema, model, Document } from 'mongoose';

export interface IJob extends Document {
  title: string;
  companyName: string;
  businessId?: Schema.Types.ObjectId;
  employerId: Schema.Types.ObjectId;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Remote';
  location: string;
  country: string;
  city: string;
  salary?: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  applicantsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    businessId: {
      type: Schema.Types.ObjectId,
      ref: 'Business',
      index: true,
    },
    employerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'],
      index: true,
    },
    location: {
      type: String,
      required: true,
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
    salary: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    requirements: {
      type: [String],
      default: [],
    },
    skillsRequired: {
      type: [String],
      default: [],
      index: true,
    },
    applicantsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const JobModel = model<IJob>('Job', JobSchema);
export default JobModel;
