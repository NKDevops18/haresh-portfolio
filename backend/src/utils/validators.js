import { z } from 'zod';

const safeUrlSchema = z
  .string()
  .trim()
  .max(400)
  .refine(
    (val) =>
      val === '' ||
      val.startsWith('/') ||
      val.startsWith('https://') ||
      val.startsWith('http://'),
    'URL must be relative or start with http:// or https://'
  );

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required').max(160),
  password: z.string().min(6, 'Password is required').max(128),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2).max(100).optional(),
  badgeText: z.string().trim().max(80).optional(),
  degreeHeadline: z.string().trim().max(120).optional(),
  currentYearLabel: z.string().trim().max(60).optional(),
  tagline: z.string().trim().max(100).optional(),
  rolesLine: z.string().trim().max(160).optional(),
  aboutHeading: z.string().trim().max(140).optional(),
  aboutParagraphs: z.array(z.string().trim().min(1).max(1000)).max(8).optional(),
  heroPortraitUrl: safeUrlSchema.optional(),
  aboutPortraitUrl: safeUrlSchema.optional(),
  contact: z
    .object({
      phone: z.string().trim().max(40).optional(),
      email: z.string().trim().email().max(160).optional(),
      linkedinLabel: z.string().trim().max(100).optional(),
      linkedinUrl: safeUrlSchema.optional(),
      githubLabel: z.string().trim().max(100).optional(),
      githubUrl: safeUrlSchema.optional(),
    })
    .optional(),
});

export const skillCreateSchema = z.object({
  name: z.string().trim().min(1, 'Skill name is required').max(80),
  category: z.enum(['Technical', 'Professional', 'Additional']),
  detail: z.string().trim().min(1, 'Skill description is required').max(280),
  iconKey: z
    .enum([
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
    ])
    .default('cpu'),
  order: z.number().int().min(0).max(9999).default(0),
});

export const skillUpdateSchema = skillCreateSchema.partial();

export const educationCreateSchema = z.object({
  institution: z.string().trim().min(2).max(160),
  degree: z.string().trim().min(2).max(160),
  status: z.string().trim().min(1).max(80),
  period: z.string().trim().min(2).max(60),
  milestones: z
    .array(
      z.object({
        year: z.string().trim().min(1).max(40),
        title: z.string().trim().min(1).max(120),
        description: z.string().trim().min(1).max(400),
      })
    )
    .max(10)
    .default([]),
  order: z.number().int().min(0).max(9999).default(0),
});

export const educationUpdateSchema = educationCreateSchema.partial();

export const experienceCreateSchema = z.object({
  company: z.string().trim().min(2).max(160),
  position: z.string().trim().min(2).max(100),
  location: z.string().trim().max(100).default(''),
  duration: z.string().trim().min(2).max(80),
  highlights: z.array(z.string().trim().min(1).max(400)).max(20).default([]),
  order: z.number().int().min(0).max(9999).default(0),
});

export const experienceUpdateSchema = experienceCreateSchema.partial();

export const contactSubmitSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters').max(180),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
  // Honeypot field for spam bots — must remain empty
  website: z.string().max(200).optional(),
});

export const messageStatusSchema = z.object({
  status: z.enum(['unread', 'read', 'archived']),
});
