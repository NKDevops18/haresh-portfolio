import { Skill } from '../models/Skill.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { skillCreateSchema, skillUpdateSchema } from '../utils/validators.js';

export const listSkills = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category && ['Technical', 'Professional', 'Additional'].includes(req.query.category)) {
    filter.category = req.query.category;
  }
  const skills = await Skill.find(filter).sort({ category: 1, order: 1, createdAt: 1 }).lean();
  res.status(200).json({ success: true, data: skills });
});

export const createSkill = asyncHandler(async (req, res) => {
  const data = skillCreateSchema.parse(req.body);
  const skill = await Skill.create(data);
  res.status(201).json({ success: true, data: skill });
});

export const updateSkill = asyncHandler(async (req, res) => {
  const data = skillUpdateSchema.parse(req.body);
  const skill = await Skill.findByIdAndUpdate(req.params.id, { $set: data }, { new: true, runValidators: true });
  if (!skill) {
    return res.status(404).json({ success: false, message: 'Skill not found' });
  }
  res.status(200).json({ success: true, data: skill });
});

export const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) {
    return res.status(404).json({ success: false, message: 'Skill not found' });
  }
  res.status(200).json({ success: true, message: 'Skill deleted', data: { id: req.params.id } });
});
