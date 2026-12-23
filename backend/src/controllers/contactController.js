import crypto from 'node:crypto';
import { ContactMessage } from '../models/ContactMessage.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { cleanText } from '../utils/sanitize.js';
import { contactSubmitSchema, messageStatusSchema } from '../utils/validators.js';

export const submitMessage = asyncHandler(async (req, res) => {
  const parsed = contactSubmitSchema.parse(req.body);

  // Spam honeypot: silently reject bots filling hidden website field
  if (parsed.website && parsed.website.trim().length > 0) {
    return res.status(200).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
    });
  }

  const name = cleanText(parsed.name);
  const email = parsed.email.toLowerCase().trim();
  const subject = cleanText(parsed.subject);
  const message = cleanText(parsed.message);

  const fingerprint = crypto
    .createHash('sha256')
    .update(`${email}|${subject.toLowerCase()}|${message.toLowerCase()}`)
    .digest('hex');

  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
  const duplicate = await ContactMessage.findOne({
    fingerprint,
    createdAt: { $gte: tenMinutesAgo },
  }).lean();

  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate message detected. Please wait a few minutes before sending again.',
    });
  }

  const ipHash = req.ip ? crypto.createHash('sha256').update(req.ip).digest('hex').slice(0, 16) : '';

  const saved = await ContactMessage.create({
    name,
    email,
    subject,
    message,
    fingerprint,
    ipHash,
  });

  res.status(201).json({
    success: true,
    message: 'Thank you for reaching out! Your message has been delivered.',
    data: { id: saved._id, createdAt: saved.createdAt },
  });
});

export const listMessages = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status && ['unread', 'read', 'archived'].includes(req.query.status)) {
    filter.status = req.query.status;
  }
  const messages = await ContactMessage.find(filter)
    .select('-fingerprint -ipHash')
    .sort({ createdAt: -1 })
    .lean();

  res.status(200).json({ success: true, data: messages });
});

export const updateMessageStatus = asyncHandler(async (req, res) => {
  const { status } = messageStatusSchema.parse(req.body);
  const updated = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { $set: { status } },
    { new: true }
  ).select('-fingerprint -ipHash');

  if (!updated) {
    return res.status(404).json({ success: false, message: 'Message not found' });
  }
  res.status(200).json({ success: true, data: updated });
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Message not found' });
  }
  res.status(200).json({ success: true, message: 'Message deleted', data: { id: req.params.id } });
});
