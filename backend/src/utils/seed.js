import bcrypt from 'bcryptjs';
import { connectDB, disconnectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';
import { Education } from '../models/Education.js';
import { Experience } from '../models/Experience.js';
import { Profile } from '../models/Profile.js';
import { Skill } from '../models/Skill.js';

const DEFAULT_SKILLS = [
  { name: 'Python', category: 'Technical', detail: 'Scripting, automation, and foundational logic for embedded & IoT workflows.', iconKey: 'code', order: 1 },
  { name: 'Basic Sensor Assembly', category: 'Technical', detail: 'Precision mechanical and electrical assembly of sensing modules.', iconKey: 'cpu', order: 2 },
  { name: 'Sensor Testing & Assembly', category: 'Technical', detail: 'Calibration checks, functional verification, and end-to-end sensor builds.', iconKey: 'activity', order: 3 },
  { name: 'IoT Systems', category: 'Technical', detail: 'Hardware-to-cloud device integration, telemetry, and smart prototyping.', iconKey: 'wifi', order: 4 },
  { name: 'Networking', category: 'Technical', detail: 'Communication protocols, device connectivity, and network fundamentals.', iconKey: 'network', order: 5 },
  { name: 'Quick Learning', category: 'Professional', detail: 'Rapidly mastering new engineering tools, test benches, and creative suites.', iconKey: 'sparkles', order: 1 },
  { name: 'Communication Skills', category: 'Professional', detail: 'Clear technical documentation, team coordination, and visual storytelling.', iconKey: 'message', order: 2 },
  { name: 'Gun Soldering', category: 'Additional', detail: 'Controlled soldering execution for precision electronics and chip mounts.', iconKey: 'flame', order: 1 },
  { name: 'Electronic Component Handling', category: 'Additional', detail: 'ESD-conscious handling, sorting, and placement of sensitive components.', iconKey: 'layers', order: 2 },
  { name: 'Wire Functionality Testing', category: 'Additional', detail: 'Continuity, harness integrity, and signal reliability verification.', iconKey: 'cable', order: 3 },
  { name: 'Lug Assembly', category: 'Additional', detail: 'Secure terminal crimping and mechanical lug termination standards.', iconKey: 'wrench', order: 4 },
  { name: 'Quality Inspection', category: 'Additional', detail: 'Visual and functional QA against industrial safety and build tolerances.', iconKey: 'shield', order: 5 },
];

async function runSeed() {
  await connectDB();

  // 1. Seed initial Admin account from env (never hardcode real passwords)
  const adminEmail = (process.env.ADMIN_EMAIL || 'hareshharesh2007@gmail.com').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const adminName = process.env.ADMIN_NAME || 'Haresh J';

  if (adminPassword) {
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await Admin.create({ name: adminName, email: adminEmail, passwordHash, role: 'owner' });
      console.log(`Seeded admin account: ${adminEmail}`);
    } else {
      console.log(`Admin account already exists: ${adminEmail}`);
    }
  } else {
    console.warn('ADMIN_PASSWORD not set in .env — skipped creating admin account.');
  }

  // 2. Seed Profile
  await Profile.findOneAndUpdate(
    { slug: 'main' },
    {
      $setOnInsert: {
        slug: 'main',
        fullName: 'HARESH J',
        badgeText: 'Portfolio • ECE 3rd Year',
        degreeHeadline: 'Electronics & Communication Engineering',
        currentYearLabel: '3rd Year Student',
        tagline: 'LEARN • INNOVATE • GROW',
        rolesLine: 'Creative Mind | Technology Enthusiast | Future Innovator',
        aboutHeading: 'Beyond Creativity, Driven by Technology',
        aboutParagraphs: [
          'I am a third-year Electronics and Communication Engineering student with a strong interest in Graphic Designing, UI/UX Design, Video Editing, Photo Editing, and Adobe Creative Tools.',
          'I am also passionate about IoT and exploring emerging technologies to build innovative solutions. I enjoy working with design software and digital tools, combining technical knowledge with creativity to create impactful content and products.',
          'I believe in continuous learning, creative thinking, and transforming ideas into meaningful experiences.',
        ],
        heroPortraitUrl: '/haresh-portrait.jpg',
        aboutPortraitUrl: '/haresh-portrait.jpg',
        contact: {
          phone: '+91 6382353395',
          email: 'hareshharesh2007@gmail.com',
          linkedinLabel: 'HARESH J',
          linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=HARESH%20J',
          githubLabel: 'haresh-jeyakanth',
          githubUrl: 'https://github.com/haresh-jeyakanth',
        },
      },
    },
    { upsert: true, new: true }
  );
  console.log('Profile verified/seeded.');

  // 3. Seed Skills if empty
  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany(DEFAULT_SKILLS);
    console.log(`Seeded ${DEFAULT_SKILLS.length} skills.`);
  }

  // 4. Seed Experience if empty
  if ((await Experience.countDocuments()) === 0) {
    await Experience.create({
      company: 'JR Sensing & Technologies, Hosur',
      position: 'Intern',
      location: 'Hosur',
      duration: 'April 2026 – Present',
      highlights: [
        'Gained practical experience in temperature sensor testing and assembly.',
        'Performed wire functionality testing and lug assembly.',
        'Assisted in IoT testing and quality inspection.',
        'Worked on soldering activities involving Saizer 9K and 9K Black chips.',
        'Developed practical knowledge of electronic components, testing procedures, and industrial safety practices.',
      ],
      order: 1,
    });
    console.log('Seeded experience record.');
  }

  // 5. Seed Education if empty
  if ((await Education.countDocuments()) === 0) {
    await Education.create({
      institution: 'PANDIAN SARASWATHI YADAV ENGINEERING COLLEGE',
      degree: 'B.E. Electronics & Communication Engineering',
      status: '3rd Year Student',
      period: '2024 – 2028',
      milestones: [
        {
          year: '2024',
          title: 'Foundation in Engineering',
          description: 'Commenced B.E. in Electronics & Communication Engineering, building core circuit and programming fundamentals.',
        },
        {
          year: '2025 – 2026',
          title: 'Creative Tech & IoT Exploration',
          description: 'Merged UI/UX, graphic design, and Adobe Creative Tools with hands-on IoT systems, networking, and industrial internship experience.',
        },
        {
          year: '2026 – 2028',
          title: '3rd Year & Future Innovation',
          description: 'Advancing into embedded sensing, signal systems, and multidisciplinary product creation toward graduation.',
        },
      ],
      order: 1,
    });
    console.log('Seeded education record.');
  }

  await disconnectDB();
  console.log('Seed completed cleanly.');
}

runSeed().catch(async (err) => {
  console.error('Seed failed:', err);
  await disconnectDB();
  process.exit(1);
});
