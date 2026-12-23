import { Profile } from '../models/Profile.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { profileUpdateSchema } from '../utils/validators.js';

export const getProfile = asyncHandler(async (_req, res) => {
  const profile = await Profile.findOne({ slug: 'main' }).lean();
  if (!profile) {
    return res.status(404).json({
      success: false,
      message: 'Profile not initialized. Run npm run seed in backend.',
    });
  }
  res.status(200).json({ success: true, data: profile });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const payload = profileUpdateSchema.parse(req.body);

  const update = { ...payload };
  if (payload.contact) {
    delete update.contact;
    for (const [k, v] of Object.entries(payload.contact)) {
      if (v !== undefined) {
        update[`contact.${k}`] = v;
      }
    }
  }

  const profile = await Profile.findOneAndUpdate(
    { slug: 'main' },
    { $set: update },
    { new: true, runValidators: true, upsert: true }
  );

  res.status(200).json({ success: true, data: profile });
});
