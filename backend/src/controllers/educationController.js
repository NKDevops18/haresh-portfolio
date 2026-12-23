import { Education } from '../models/Education.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { educationCreateSchema, educationUpdateSchema } from '../utils/validators.js';

export const listEducation = asyncHandler(async (_req, res) => {
  const items = await Education.find().sort({ order: 1, createdAt: 1 }).lean();
  res.status(200).json({ success: true, data: items });
});

export const createEducation = asyncHandler(async (req, res) => {
  const data = educationCreateSchema.parse(req.body);
  const item = await Education.create(data);
  res.status(201).json({ success: true, data: item });
});

export const updateEducation = asyncHandler(async (req, res) => {
  const data = educationUpdateSchema.parse(req.body);
  const item = await Education.findByIdAndUpdate(req.params.id, { $set: data }, { new: true, runValidators: true });
  if (!item) {
    return res.status(404).json({ success: false, message: 'Education record not found' });
  }
  res.status(200).json({ success: true, data: item });
});

export const deleteEducation = asyncHandler(async (req, res) => {
  const item = await Education.findByIdAndDelete(req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Education record not found' });
  }
  res.status(200).json({ success: true, message: 'Education record deleted', data: { id: req.params.id } });
});
