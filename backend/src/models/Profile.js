import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      default: 'main',
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    badgeText: {
      type: String,
      trim: true,
      maxlength: 80,
      default: 'Portfolio • ECE 3rd Year',
    },
    degreeHeadline: {
      type: String,
      trim: true,
      maxlength: 120,
      default: 'Electronics & Communication Engineering',
    },
    currentYearLabel: {
      type: String,
      trim: true,
      maxlength: 60,
      default: '3rd Year Student',
    },
    tagline: {
      type: String,
      trim: true,
      maxlength: 100,
      default: 'LEARN • INNOVATE • GROW',
    },
    rolesLine: {
      type: String,
      trim: true,
      maxlength: 160,
      default: 'Creative Mind | Technology Enthusiast | Future Innovator',
    },
    aboutHeading: {
      type: String,
      trim: true,
      maxlength: 140,
      default: 'Beyond Creativity, Driven by Technology',
    },
    aboutParagraphs: {
      type: [String],
      default: [],
      validate: [(arr) => arr.length <= 8, 'Maximum 8 About paragraphs allowed'],
    },
    heroPortraitUrl: {
      type: String,
      trim: true,
      default: '/haresh-portrait.jpg',
    },
    aboutPortraitUrl: {
      type: String,
      trim: true,
      default: '/haresh-portrait.jpg',
    },
    contact: {
      phone: { type: String, trim: true, maxlength: 40, default: '+91 6382353395' },
      email: { type: String, trim: true, maxlength: 160, default: 'hareshharesh2007@gmail.com' },
      linkedinLabel: { type: String, trim: true, maxlength: 100, default: 'HARESH J' },
      linkedinUrl: {
        type: String,
        trim: true,
        maxlength: 300,
        default: 'https://www.linkedin.com/search/results/all/?keywords=HARESH%20J',
      },
      githubLabel: { type: String, trim: true, maxlength: 100, default: 'haresh-jeyakanth' },
      githubUrl: {
        type: String,
        trim: true,
        maxlength: 300,
        default: 'https://github.com/haresh-jeyakanth',
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Profile = mongoose.model('Profile', profileSchema);
