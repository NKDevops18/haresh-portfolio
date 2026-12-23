import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    category: {
      type: String,
      required: true,
      enum: ['Technical', 'Professional', 'Additional'],
      index: true,
    },
    detail: {
      type: String,
      required: true,
      trim: true,
      maxlength: 280,
    },
    iconKey: {
      type: String,
      enum: [
        'code',
        'cpu',
        'activity',
        'wifi',
        'network',
        'sparkles',
        'message',
        'flame',
        'layers',
        'cable',
        'wrench',
        'shield',
      ],
      default: 'cpu',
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

export const Skill = mongoose.model('Skill', skillSchema);
