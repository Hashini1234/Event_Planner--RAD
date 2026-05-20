import { Schema, model, Types } from 'mongoose'

const timelineItemSchema = new Schema(
  {
    title: String,
    dueDate: Date,
    completed: { type: Boolean, default: false },
    owner: String,
  },
  { _id: true },
)

const eventSchema = new Schema(
  {
    customer: { type: Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    type: {
      type: String,
      enum: ['Wedding', 'Engagement', 'Birthday', 'Corporate Event', 'Anniversary', 'Other'],
      required: true,
    },
    date: { type: Date, required: true, index: true },
    time: String,
    venue: {
      name: String,
      address: String,
      city: String,
      geo: { lat: Number, lng: Number },
    },
    budget: { type: Number, min: 0, required: true },
    timeline: [timelineItemSchema],
    status: { type: String, enum: ['planning', 'confirmed', 'completed', 'cancelled'], default: 'planning' },
  },
  { timestamps: true },
)

export const EventModel = model('Event', eventSchema)
