import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    position: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    location: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    duration: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    highlights: {
      type: [String],
      default: [],
      validate: [(arr) => arr.length <= 20, 'Maximum 20 highlights allowed'],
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

export const Experience = mongoose.model('Experience', experienceSchema);
