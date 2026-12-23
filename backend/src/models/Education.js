import mongoose from 'mongoose';

const milestoneSchema = new mongoose.Schema(
  {
    year: { type: String, required: true, trim: true, maxlength: 40 },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 400 },
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    institution: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    degree: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    status: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    period: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    milestones: {
      type: [milestoneSchema],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Education = mongoose.model('Education', educationSchema);
