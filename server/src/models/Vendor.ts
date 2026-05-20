import { Schema, model, Types } from 'mongoose'

export const vendorCategories = [
  'Photography',
  'Catering',
  'Decoration',
  'Music/DJ',
  'Makeup',
  'Bridal Services',
  'Hotels',
  'Event Halls',
] as const

const packageSchema = new Schema(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true, min: 0 },
    inclusions: [String],
  },
  { _id: false },
)

const vendorSchema = new Schema(
  {
    owner: { type: Types.ObjectId, ref: 'User', required: true, index: true },
    businessName: { type: String, required: true, trim: true },
    category: { type: String, enum: vendorCategories, required: true, index: true },
    description: String,
    city: { type: String, required: true, index: true },
    address: String,
    images: [String],
    packages: [packageSchema],
    availability: [{ type: Date }],
    averageRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    verified: { type: Boolean, default: false, index: true },
    approvedAt: Date,
    bankAccountLast4: String,
  },
  { timestamps: true },
)

vendorSchema.index({ businessName: 'text', description: 'text', city: 'text' })

export const VendorModel = model('Vendor', vendorSchema)
