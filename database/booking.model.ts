import mongoose, { Schema, Document, Model, Types } from 'mongoose';
import { Event } from './event.model';

// Booking interface with strict types
interface BookingAttrs {
  eventId: Types.ObjectId;
  email: string;
}

export interface BookingDocument extends BookingAttrs, Document {
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<BookingDocument>(
  {
    eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true, index: true },
    email: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Pre-save hook for event existence and email validation
BookingSchema.pre<BookingDocument>('save', async function (next) {
  // Validate eventId references an existing Event
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    return next(new Error('Referenced event does not exist'));
  }

  // Email format validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(this.email)) {
    return next(new Error('Invalid email format'));
  }

  next();
});

export const Booking: Model<BookingDocument> =
  mongoose.models.Booking || mongoose.model<BookingDocument>('Booking', BookingSchema);
