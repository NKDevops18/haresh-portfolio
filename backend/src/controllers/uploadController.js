import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { v2 as cloudinary } from 'cloudinary';
import sharp from 'sharp';
import { env } from '../config/env.js';
import { hasValidImageMagicBytes } from '../middleware/upload.js';
import { Profile } from '../models/Profile.js';
import { asyncHandler } from '../utils/asyncHandler.js';

if (env.hasCloudinary) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
}

const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads');

function uploadBufferToCloudinary(buffer, folder, publicId) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: publicId,
        resource_type: 'image',
        overwrite: true,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export const uploadPortrait = asyncHandler(async (req, res) => {
  if (!req.file || !req.file.buffer) {
    return res.status(400).json({ success: false, message: 'Please attach an image file.' });
  }

  if (!hasValidImageMagicBytes(req.file.buffer)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid image content. Only authentic JPG, PNG, and WebP files are accepted.',
    });
  }

  const target = req.body.target === 'about' ? 'about' : 'hero';
  const preserveAlpha = req.file.mimetype === 'image/png' || req.file.mimetype === 'image/webp';

  // Optimize image & strip EXIF metadata with sharp
  const optimizedBuffer = preserveAlpha
    ? await sharp(req.file.buffer)
        .rotate()
        .resize({ width: 1400, height: 1800, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 88, alphaQuality: 95 })
        .toBuffer()
    : await sharp(req.file.buffer)
        .rotate()
        .resize({ width: 1400, height: 1800, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 86 })
        .toBuffer();

  const fileId = `portrait-${target}-${crypto.randomBytes(6).toString('hex')}`;
  let imageUrl = '';
  let storageProvider = 'local';

  if (env.hasCloudinary) {
    const result = await uploadBufferToCloudinary(optimizedBuffer, env.cloudinary.folder, fileId);
    imageUrl = result.secure_url;
    storageProvider = 'cloudinary';
  } else {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${fileId}.webp`;
    await fs.writeFile(path.join(UPLOAD_DIR, filename), optimizedBuffer);
    imageUrl = `${req.protocol}://${req.get('host')}/uploads/${filename}`;
  }

  const updateField = target === 'about' ? { aboutPortraitUrl: imageUrl } : { heroPortraitUrl: imageUrl };
  await Profile.findOneAndUpdate({ slug: 'main' }, { $set: updateField }, { upsert: true });

  res.status(201).json({
    success: true,
    message: 'Portrait uploaded and optimized successfully.',
    data: {
      target,
      url: imageUrl,
      storage: storageProvider,
    },
  });
});
