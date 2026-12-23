export const PROFILE = {
  name: 'HARESH J',
  role: 'Electronics & Communication Engineering Student',
  rolesLine: 'Creative Mind | Technology Enthusiast | Future Innovator',
  tagline: 'LEARN • INNOVATE • GROW',
  footerTagline: 'Designed with Creativity. Driven by Technology.',
  portraitUrl: '/haresh-portrait.jpg',
  aboutHeading: 'Beyond Creativity, Driven by Technology',
  aboutParagraphs: [
    'I am a third-year Electronics and Communication Engineering student with a strong interest in Graphic Designing, UI/UX Design, Video Editing, Photo Editing, and Adobe Creative Tools.',
    'I am also passionate about IoT and exploring emerging technologies to build innovative solutions. I enjoy working with design software and digital tools, combining technical knowledge with creativity to create impactful content and products.',
    'I believe in continuous learning, creative thinking, and transforming ideas into meaningful experiences.',
  ],
  creativeFocus: [
    'Graphic Designing',
    'UI/UX Design',
    'Video Editing',
    'Photo Editing',
    'Adobe Creative Tools',
    'IoT & Emerging Tech',
  ],
};

export interface SkillItem {
  name: string;
  category: 'technical' | 'professional' | 'additional';
  iconName:
    | 'code'
    | 'cpu'
    | 'activity'
    | 'radio'
    | 'network'
    | 'sparkles'
    | 'message'
    | 'flame'
    | 'wrench'
    | 'zap'
    | 'link'
    | 'shield';
  description: string;
}

export const SKILLS_DATA: {
  id: 'technical' | 'professional' | 'additional';
  label: string;
  subtitle: string;
  items: SkillItem[];
}[] = [
  {
    id: 'technical',
    label: 'Technical Skills',
    subtitle: 'Core electronics, embedded systems & programming foundations',
    items: [
      {
        name: 'Python',
        category: 'technical',
        iconName: 'code',
        description: 'Foundational scripting and problem-solving for engineering tasks.',
      },
      {
        name: 'Basic Sensor Assembly',
        category: 'technical',
        iconName: 'cpu',
        description: 'Structured assembly of sensor units and sub-components.',
      },
      {
        name: 'Sensor Testing & Assembly',
        category: 'technical',
        iconName: 'activity',
        description: 'Hands-on testing workflows and temperature sensor calibration checks.',
      },
      {
        name: 'IoT Systems',
        category: 'technical',
        iconName: 'radio',
        description: 'Connected device concepts, testing support, and emerging tech exploration.',
      },
      {
        name: 'Networking',
        category: 'technical',
        iconName: 'network',
        description: 'Understanding communication fundamentals across connected systems.',
      },
    ],
  },
  {
    id: 'professional',
    label: 'Professional Skills',
    subtitle: 'Adaptability, teamwork & clear engineering communication',
    items: [
      {
        name: 'Quick Learning',
        category: 'professional',
        iconName: 'sparkles',
        description: 'Rapidly grasping new hardware tools, software workflows, and processes.',
      },
      {
        name: 'Communication Skills',
        category: 'professional',
        iconName: 'message',
        description: 'Articulating technical observations and creative concepts clearly.',
      },
    ],
  },
  {
    id: 'additional',
    label: 'Additional Skills',
    subtitle: 'Industrial hardware handling, soldering & quality practices',
    items: [
      {
        name: 'Gun Soldering',
        category: 'additional',
        iconName: 'flame',
        description: 'Practical soldering execution including Saizer 9K and 9K Black chips.',
      },
      {
        name: 'Electronic Component Handling',
        category: 'additional',
        iconName: 'wrench',
        description: 'Safe, disciplined handling of delicate electronic parts and assemblies.',
      },
      {
        name: 'Wire Functionality Testing',
        category: 'additional',
        iconName: 'zap',
        description: 'Verifying wire continuity, reliability, and functional integrity.',
      },
      {
        name: 'Lug Assembly',
        category: 'additional',
        iconName: 'link',
        description: 'Precision termination and lug attachment for industrial assemblies.',
      },
      {
        name: 'Quality Inspection',
        category: 'additional',
        iconName: 'shield',
        description: 'Detail-focused verification aligned with industrial safety standards.',
      },
    ],
  },
];

export const EXPERIENCE_DATA = [
  {
    company: 'JR Sensing & Technologies, Hosur',
    position: 'Intern',
    duration: 'April 2026 – Present',
    tag: 'Industrial Internship',
    responsibilities: [
      'Gained practical experience in temperature sensor testing and assembly.',
      'Performed wire functionality testing and lug assembly.',
      'Assisted in IoT testing and quality inspection.',
      'Worked on soldering activities involving Saizer 9K and 9K Black chips.',
      'Developed practical knowledge of electronic components, testing procedures, and industrial safety practices.',
    ],
  },
];

export const EDUCATION_DATA = [
  {
    institution: 'PANDIAN SARASWATHI YADAV ENGINEERING COLLEGE',
    degree: 'B.E. Electronics & Communication Engineering',
    status: '3rd Year Student',
    period: '2024 – 2028',
    description:
      'Building a strong foundation in electronics, communication engineering, IoT systems, and practical industrial hardware while pursuing creative disciplines in UI/UX, graphic design, and digital media.',
  },
];

export const CONTACT_DATA = {
  phoneDisplay: '+91 6382353395',
  phoneHref: 'tel:+916382353395',
  email: 'hareshharesh2007@gmail.com',
  emailHref: 'mailto:hareshharesh2007@gmail.com',
  linkedinLabel: 'HARESH J',
  linkedinHref: 'https://www.linkedin.com/search/results/people/?keywords=HARESH%20J',
  githubLabel: 'haresh-jeyakanth',
  githubHref: 'https://github.com/haresh-jeyakanth',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
