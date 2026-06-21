import { Schema, model, Document } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  organizerName: string;
  organizerId: Schema.Types.ObjectId;
  type: 'Webinar' | 'In-person' | 'Networking' | 'Cultural' | 'Workshop';
  description: string;
  date: string;
  time: string;
  location: string;
  country: string;
  city: string;
  ticketPrice?: string;
  link?: string;
  attendeesCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    organizerName: {
      type: String,
      required: true,
      trim: true,
    },
    organizerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['Webinar', 'In-person', 'Networking', 'Cultural', 'Workshop'],
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
      index: true,
    },
    time: {
      type: String,
      required: true,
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
    ticketPrice: {
      type: String,
      default: 'Free',
    },
    link: {
      type: String,
    },
    attendeesCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export const EventModel = model<IEvent>('Event', EventSchema);
export default EventModel;
