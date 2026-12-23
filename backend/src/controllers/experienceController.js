import { Experience } from '../models/Experience.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { experienceCreateSchema, experienceUpdateSchema } from '../utils/validators.js';

export const listExperience = asyncHandler(async (_req, res) => {
  const items = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
  res.status(200).json({ success: true, data: items });
});

export const createExperience = asyncHandler(async (req, res) => {
  const data = experienceCreateSchema.parse(req.body);
  const item = await Experience.create(data);
  res.status(201).json({ success: true, data: item });
});

export const updateExperience = asyncHandler(async (req, res) => {
  const data = experienceUpdateSchema.parse(req.body);
  const item = await Experience.findByIdAndUpdate(req.params.id, { $set: data }, { new: true, runValidators: true });
  if (!item) {
    return res.status(404).json({ success: false, message: 'Experience record not found' });
  }
  res.status(200).json({ success: true, data: item });
});

export const deleteExperience = asyncHandler(async (req, res) => {
  const item = await Experience.findByIdAndDelete(req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Experience record not found' });
  }
  res.status(200).json({ success: true, message: 'Experience record deleted', data: { id: req.params.id } });
});
