import mongoose, { Schema, Document, Model } from 'mongoose';
import slugify from 'slugify';

// Event interface with strict types
define interface EventAttrs {
  title: string;
  slug?: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
}

export interface EventDocument extends EventAttrs, Document {
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<EventDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    description: { type: String, required: true },
    overview: { type: String, required: true },
    image: { type: String, required: true },
    venue: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    mode: { type: String, required: true },
    audience: { type: String, required: true },
    agenda: { type: [String], required: true },
    organizer: { type: String, required: true },
    tags: { type: [String], required: true },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Pre-save hook for slug, date, and time normalization
EventSchema.pre<EventDocument>('save', function (next) {
  // Validate required fields
  [
    'title', 'description', 'overview', 'image', 'venue', 'location',
    'date', 'time', 'mode', 'audience', 'agenda', 'organizer', 'tags',
  ].forEach((field) => {
    if (!this.get(field) || (Array.isArray(this.get(field)) && this.get(field).length === 0)) {
      return next(new Error(`${field} is required and cannot be empty`));
    }
  });

  // Slug generation (only if title changed)
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }

  // Date normalization to ISO
  if (this.isModified('date')) {
    const dateObj = new Date(this.date);
    if (isNaN(dateObj.getTime())) {
      return next(new Error('Invalid date format'));
    }
    this.date = dateObj.toISOString().split('T')[0];
  }

  // Time normalization (HH:mm format)
  if (this.isModified('time')) {
    const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (!timePattern.test(this.time)) {
      return next(new Error('Time must be in HH:mm format'));
    }
    this.time = this.time;
  }

  next();
});

export const Event: Model<EventDocument> =
  mongoose.models.Event || mongoose.model<EventDocument>('Event', EventSchema);
