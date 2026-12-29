import type { Brand } from '../components/ui/BrandIcon';
import type {
  About,
  Certificate,
  EducationItem,
  ExperienceItem,
  ProcessStep,
  Project,
  Recognition,
  Service,
  SkillGroup,
} from '../types';

export const PROFILE = {
  name: 'P. Swyom Sanjog',
  role: 'React Native and full-stack app developer',
  bio: 'I build cross-platform mobile apps and responsive websites end to end: the React Native or web interface, the API integration, and the Supabase or Django backend behind it. I am also completing my B.Tech in Computer Science.',
  email: 'pswayamsanjog0@gmail.com',
  phone: '+91 8018072417',
  location: 'Odisha, India',
  availability: 'Open for full-time roles, internships & freelance projects',
  resumePdf: 'assets/Swyom Resume.pdf',
};

export const DEVTO_USERNAME = 'swyom_sanjog_4908464907cc';
export const DEVTO_URL = `https://dev.to/${DEVTO_USERNAME}`;
export const GITHUB_URL = 'https://github.com/Swyom';

export const SOCIALS: { name: Brand; url: string }[] = [
  { name: 'GitHub', url: GITHUB_URL },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/swyom-sanjog' },
  { name: 'X', url: 'https://x.com/SwyomSanjog' },
  { name: 'DEV.to', url: DEVTO_URL },
];

export const STATS = [
  { value: '1 yr', label: 'React Native experience' },
  { value: '3', label: 'freelance apps delivered' },
  { value: '2', label: 'remote internships completed' },
];

export const ABOUT: About = {
  heading: 'Building reliable apps, end to end',
  /** The first paragraph is shown as the lead. */
  bio: [
    'B.Tech Computer Science student with 1 year of hands-on experience in React Native development, building cross-platform Android & iOS mobile applications and responsive websites.',
    'Delivered three freelance applications end to end — a food pre-ordering and meal subscription app, a shop billing app with emailed receipts, and a daily habit tracker — handling everything from client requirements and UI implementation to Supabase backend integration.',
    'Skilled in React Native, Expo, JavaScript (ES6+), Python, SQL, Supabase, PostgreSQL, Firebase, REST APIs, and Django, with remote internship experience at CodSoft and YHills and open-source contributions in GirlScript Summer of Code (GSSoC).',
  ],
  features: [
    {
      icon: 'smartphone',
      title: 'Cross-platform mobile',
      desc: 'Android & iOS apps built with React Native and Expo using reusable components and clean, responsive UI.',
    },
    {
      icon: 'server',
      title: 'Backend and API integration',
      desc: 'Supabase, PostgreSQL, Firebase, Django, and REST APIs wired reliably for dynamic data, auth, and storage.',
    },
    {
      icon: 'handshake',
      title: 'End-to-end freelancing',
      desc: 'Three client apps delivered from requirements gathering and UI design through backend setup and testing.',
    },
    {
      icon: 'trophy',
      title: 'Hackathons and open source',
      desc: 'Top 6 at GIFT College Hackathon, Top 30 in Google Arcade Program, and GSSoC open-source contributor.',
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance-rn',
    role: 'Freelance React Native Developer',
    company: 'Self-Employed',
    location: 'Remote',
    period: 'Mar 2026',
    type: 'Freelance',
    stack: ['React Native', 'Expo', 'Supabase'],
    highlights: [
      'Food pre-ordering app: lets customers book meals for a pickup time slot and subscribe to recurring daily meal plans.',
      'Shop billing app: staff add items, bills are generated automatically and receipts are emailed, replacing manual billing.',
      'Habit tracker app: users add daily habits, check them off each day and track their consistency over time.',
      'Handled each project end to end: gathered client requirements, designed the UI, built features in React Native with Expo and set up Supabase for data storage.',
    ],
  },
  {
    id: 'codsoft-intern',
    role: 'Mobile App Development Intern',
    company: 'CodSoft',
    location: 'Remote',
    period: 'Jul 2025 – Aug 2025',
    type: 'Internship',
    stack: ['React Native', 'REST APIs'],
    highlights: [
      'Built cross-platform React Native screens from reusable UI components.',
      'Connected REST APIs to app workflows to fetch and display data for dynamic features.',
      'Found and fixed bugs to improve app stability and the overall user experience.',
    ],
  },
  {
    id: 'yhills-intern',
    role: 'Web Development Intern',
    company: 'YHills',
    location: 'Remote',
    period: 'Jun 2025 – Jul 2025',
    type: 'Internship',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Built and maintained responsive web pages with HTML5, CSS3 and JavaScript for mobile, tablet and desktop screens.',
      'Reworked page layouts with a mobile-first approach and delivered on project deadlines with the team.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech), Computer Science and Engineering',
    institution: 'Synergy Institute of Engineering and Technology, Dhenkanal, Odisha',
    period: '2023 – 2027',
  },
  {
    degree: 'Senior Secondary (CBSE), Science (PCM) with Information Technology',
    institution: 'Kendriya Vidyalaya No. 1, Angul, Odisha',
    period: '2021 – 2023',
  },
];

export const FREELANCE_PROCESS: ProcessStep[] = [
  {
    icon: 'messageSquare',
    title: 'Requirements and scope',
    desc: 'Clarify client goals, user workflows, data needs, and key screens so the app solves the real problem first.',
  },
  {
    icon: 'penTool',
    title: 'UI design and layout',
    desc: 'Translate ideas or Figma designs into clean, mobile-first interfaces built for readability and simple navigation.',
  },
  {
    icon: 'code',
    title: 'Build and backend setup',
    desc: 'Develop reusable React Native & Expo screens and connect Supabase, PostgreSQL, or REST APIs for live data.',
  },
  {
    icon: 'rocket',
    title: 'Testing and delivery',
    desc: 'Test flows across Android & iOS screen sizes, fix bugs for stability, and hand over a reliable, ready-to-use app.',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'mobile-dev',
    icon: 'smartphone',
    title: 'Mobile app development',
    shortDesc: 'One app for Android and iOS, built with React Native and Expo.',
    fullDesc: 'End-to-end mobile app development with React Native and Expo, from reusable UI components and responsive navigation to Supabase authentication, data storage and REST API integration.',
    deliverables: ['Cross-platform Android and iOS builds', 'Reusable React Native UI components', 'Supabase auth and data storage', 'REST API integration'],
    tools: ['React Native', 'Expo', 'JavaScript', 'Supabase', 'REST APIs'],
    timeline: '2–4 weeks',
  },
  {
    id: 'web-dev',
    icon: 'globe',
    title: 'Web development',
    shortDesc: 'Responsive websites that work on phones, tablets and desktops.',
    fullDesc: 'Building reliable, responsive web pages with HTML5, CSS3, JavaScript and React, with content your team can manage and data connected where the site needs it.',
    deliverables: ['Responsive web pages', 'Mobile-first layouts', 'Content management and auth flows'],
    tools: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    timeline: '2–3 weeks',
  },
  {
    id: 'ui-ux-design',
    icon: 'palette',
    title: 'UI/UX design',
    shortDesc: 'Clear, easy-to-use screens from your idea or your Figma file.',
    fullDesc: 'Designing and implementing mobile-first, responsive layouts with clear navigation, strong readability and accessible flows for real users, including non-technical audiences and children.',
    deliverables: ['Mobile-first responsive layouts', 'Figma-to-UI implementation', 'Consistent component styling', 'Clear navigation and user flows'],
    tools: ['Figma', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    timeline: '1–2 weeks',
  },
  {
    id: 'backend-api',
    icon: 'server',
    title: 'Backend and API development',
    shortDesc: 'The database, login and APIs your app or website runs on.',
    fullDesc: 'Setting up database-backed workflows with Django, REST APIs, Supabase, PostgreSQL and Firebase, and connecting them to your app or website.',
    deliverables: ['REST API connections and workflows', 'Supabase or PostgreSQL schema setup', 'Authentication flows'],
    tools: ['Django', 'Supabase', 'PostgreSQL', 'Firebase', 'REST APIs'],
    timeline: '2–3 weeks',
  },
  {
    id: 'redesign-debug',
    icon: 'wrench',
    title: 'App redesign and bug fixing',
    shortDesc: 'A better layout and fewer bugs for the app you already have.',
    fullDesc: 'Reworking existing page or app layouts with a mobile-first approach, diagnosing and fixing bugs to improve stability, and polishing performance and usability to meet deadlines.',
    deliverables: ['Mobile-first layout rework', 'Bug diagnosis and stability fixes', 'Reusable component cleanup', 'API workflow debugging'],
    tools: ['React Native', 'JavaScript', 'VS Code', 'Git & GitHub'],
    timeline: '1–2 weeks',
  },
];

/** Technology name to file name in public/assets/tech (without extension). */
export const TECH_ICONS = {
  'React Native': 'react',
  Expo: 'expo',
  React: 'react',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'Tailwind CSS': 'tailwindcss',
  HTML5: 'html5',
  CSS3: 'css3',
  Python: 'python',
  Django: 'django',
  FastAPI: 'fastapi',
  'Node.js': 'nodejs',
  PostgreSQL: 'postgresql',
  Supabase: 'supabase',
  Firebase: 'firebase',
  'Git & GitHub': 'git',
  'VS Code': 'vscode',
  Figma: 'figma',
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Languages',
    detail: 'ES6+, SQL',
    skills: ['JavaScript', 'Python', 'TypeScript'],
  },
  {
    name: 'Mobile',
    detail: 'Android, iOS, Cross-Platform',
    skills: ['React Native', 'Expo'],
  },
  {
    name: 'Tools',
    detail: 'Version control & design',
    skills: ['Git & GitHub', 'VS Code', 'Figma'],
  },
  {
    name: 'Backend & Databases',
    detail: 'REST APIs, API Integration',
    skills: ['Supabase', 'PostgreSQL', 'Firebase', 'Django'],
  },
  {
    name: 'Frontend',
    detail: 'Responsive Design, Figma-to-UI',
    skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
];

/**
 * `image` is a file name prefix in public/assets/projects (`<image>-640.webp`, `<image>-1200.webp`).
 * Matches the current resume's featured projects and three freelance client apps.
 * `category` drives the filter. `problem` and `solution` are the two short lines on the card.
 * Add `githubUrl` / `liveUrl` only when the link is public: private repositories show visitors a 404.
 */
export const PROJECTS: Project[] = [
  {
    id: 'ama-bhasa',
    title: 'Ama Bhasa – Government Language-Learning App',
    category: 'Public-interest apps',
    context: 'Government app',
    date: '2026',
    problem: 'Santhali, Ho and Juang speaking students need to learn Odia, starting from the language they already speak.',
    solution: 'Teaches Odia through the student’s mother tongue. Teachers get their own panel for word sets, audio, tests and reports.',
    longDescription: 'Developing an Android app that helps Santhali, Ho and Juang speaking students learn Odia through their mother tongue. Features a teacher panel to manage students, assign word sets, run tests with reports and add words with audio, wrapped in a child-friendly UI inspired by Santal Sohrai art.',
    image: 'ama-bhasa',
    icon: 'bookOpen',
    tech: ['React Native', 'Expo', 'Supabase'],
    tags: ['Government App', 'EdTech'],
    metrics: [
      { label: 'Languages', value: 'Santhali · Ho · Juang' },
      { label: 'Year', value: '2026' },
      { label: 'Backend', value: 'Supabase' },
    ],
    features: [
      'Mother-tongue learning flows helping students learn Odia step by step',
      'Teacher panel to manage students, assign word sets, and run tests with reports',
      'Supabase-backed CMS to add, delete, show or hide word sets, videos, books, and audio',
      'Child-friendly interface inspired by Santal Sohrai art with Supabase auth and storage',
    ],
  },
  {
    id: 'smart-agriculture',
    title: 'Smart Agriculture App',
    category: 'Public-interest apps',
    context: 'Agriculture',
    date: 'Jan 2025',
    problem: 'Farmers with limited technical experience need current agricultural data they can read quickly.',
    solution: 'Combines live API data with Supabase storage in a simple interface with clear navigation.',
    longDescription: 'Built an app that gives farmers real-time agricultural data, combining live API data with Supabase storage. Designed a simple interface with clear navigation for users with limited technical experience.',
    image: 'smart-agriculture',
    icon: 'sprout',
    tech: ['React Native', 'Supabase'],
    tags: ['REST APIs', 'AgriTech'],
    metrics: [
      { label: 'Users', value: 'Farmers' },
      { label: 'Date', value: 'Jan 2025' },
      { label: 'Database', value: 'Supabase' },
    ],
    features: [
      'Real-time agricultural data combining live API feeds with Supabase storage',
      'Weather updates, crop monitoring status, and seasonal advisory cards',
      'Simple interface with clear navigation for users with limited technical experience',
      'High-readability layout structured for quick access in the field',
    ],
  },
  {
    id: 'hse-safety-app',
    title: 'HSE Safety App – BPUT Hackathon',
    category: 'Public-interest apps',
    context: 'BPUT Hackathon',
    date: '2025',
    problem: 'Field workers need a fast way to report incidents and check safety guidelines.',
    solution: 'Quick incident reporting, an emergency SOS alert and safety guidelines in one app.',
    longDescription: 'Built a workplace safety app for field workers with quick incident reporting and in-app safety guidelines. Engineered under time constraints during the BPUT Hackathon for rapid, accessible hazard escalation.',
    image: 'hse-safety',
    icon: 'hardhat',
    tech: ['React Native', 'Expo', 'Supabase'],
    tags: ['Hackathon', 'Field Safety'],
    githubUrl: 'https://github.com/Swyom/Human-Safety-App',
    metrics: [
      { label: 'Event', value: 'BPUT Hackathon' },
      { label: 'Year', value: '2025' },
      { label: 'Focus', value: 'Field Safety' },
    ],
    features: [
      'Quick one-tap incident reporting and emergency SOS alert flow',
      'In-app workplace health, safety & environment guidelines',
      'Safety checklist tracking for field workers',
      'High-contrast dark interface designed for fast readability on site',
    ],
  },
  {
    id: 'food-pre-ordering',
    title: 'Food Pre-Ordering & Meal Subscription App',
    category: 'Client projects',
    context: 'Freelance client',
    date: 'Mar 2026',
    problem: 'Customers need to book meals ahead for a set pickup time, once or every day.',
    solution: 'Lets customers book a meal for a pickup slot and subscribe to recurring daily meal plans.',
    longDescription: 'Handled end to end for a freelance client: gathered client requirements, designed the UI, built features in React Native with Expo, and set up Supabase for data storage so customers can book pickup time slots and subscribe to recurring daily meal plans.',
    image: 'food-pre-ordering',
    icon: 'utensils',
    tech: ['React Native', 'Expo', 'Supabase'],
    tags: ['Client Project'],
    githubUrl: 'https://github.com/Swyom/FoodDeliveryApp',
    metrics: [
      { label: 'Order Flow', value: 'Pickup Slots' },
      { label: 'Plans', value: 'Daily Meals' },
      { label: 'Delivery', value: 'Freelance Client' },
    ],
    features: [
      'Book meals ahead for a chosen pickup time slot',
      'Subscribe to recurring daily meal plans',
      'End-to-end delivery from requirements and UI design to Supabase storage',
      'Clean mobile menu and weekday subscription selector',
    ],
  },
  {
    id: 'digital-shop-billing',
    title: 'Digital Shop Billing App',
    category: 'Client projects',
    context: 'Freelance client',
    date: 'Mar 2026',
    problem: 'The shop was billing its customers manually.',
    solution: 'Staff add items, the bill is generated automatically, and the receipt is emailed to the customer.',
    longDescription: 'Built end to end for a freelance client so shop staff can quickly add items, auto-generate itemized bills, and email digital receipts to customers, completely replacing manual paper billing.',
    image: 'shop-billing',
    icon: 'receipt',
    tech: ['React Native', 'Expo', 'Supabase'],
    tags: ['Client Project'],
    metrics: [
      { label: 'Billing', value: 'Automated' },
      { label: 'Receipts', value: 'Emailed' },
      { label: 'Delivery', value: 'Freelance Client' },
    ],
    features: [
      'Quick item entry with automatic bill generation',
      'Automated emailed digital receipts replacing manual paper bills',
      'Supabase data storage for invoice and transaction records',
      'Simple checkout UI built for fast daily counter use',
    ],
  },
  {
    id: 'abhyas',
    title: 'Abhyas – Daily Habit Tracker App',
    category: 'Client projects',
    context: 'Freelance client',
    date: 'Mar 2026',
    problem: 'Daily habits are hard to keep up when progress is not visible.',
    solution: 'Users add daily habits, check them off each day and see their consistency over time.',
    longDescription: 'Built end to end for a freelance client: gathered requirements, designed a distraction-free dark UI, built features in React Native with Expo, and set up Supabase storage so users can add daily habits, check them off daily, and track consistency over time.',
    image: 'abhyas',
    icon: 'dumbbell',
    tech: ['React Native', 'Expo', 'Supabase'],
    tags: ['Client Project'],
    metrics: [
      { label: 'Tracking', value: 'Daily Streaks' },
      { label: 'Insights', value: 'Consistency' },
      { label: 'Delivery', value: 'Freelance Client' },
    ],
    features: [
      'Add daily habits and check them off each day',
      'Streak ring and consistency tracking over time',
      'Supabase-backed persistence for user logs and history',
      'Minimal dark interface built for daily focus',
    ],
  },
];

/**
 * Titles, issuers and dates are transcribed from the certificate images themselves.
 * `image` is a file name in public/assets/certificates (`<image>.webp` plus a `<image>-560.webp` thumbnail).
 */
export const CERTIFICATES: Certificate[] = [
  { title: 'Android App Development Internship', issuer: 'CodSoft', date: 'Apr 2025', image: 'android-internship', width: 1000, height: 703 },
  { title: 'Web Development Internship', issuer: 'YHills', date: 'Jul – Aug 2024', image: 'webdev-internship', width: 1000, height: 707 },
  { title: 'Codenexus Hackathon, Festronix 2K26', issuer: 'GIFT Autonomous, Bhubaneswar', date: 'Feb 2026', image: 'festronix-hackathon', width: 1000, height: 707 },
  { title: 'GenAI Buildathon, Generative AI Mastery Workshop', issuer: 'NxtWave', date: 'Aug 2025', image: 'genai-buildathon', width: 1400, height: 990 },
  { title: 'Big Data Integration and Processing', issuer: 'UC San Diego, Coursera', date: 'Apr 2025', image: 'big-data-integration', width: 1000, height: 773 },
  { title: 'Big Data Modeling and Management Systems', issuer: 'UC San Diego, Coursera', date: 'Apr 2025', image: 'big-data-modeling', width: 1000, height: 773 },
  { title: 'Machine Learning With Big Data', issuer: 'UC San Diego, Coursera', date: 'Mar 2025', image: 'machine-learning-bigdata', width: 1000, height: 773 },
];

/** Achievements & cohorts listed on the resume without a separate image card above. */
export const RECOGNITION: Recognition[] = [
  { icon: 'trophy', title: 'Top 6 team finish', detail: 'GIFT College Hackathon' },
  { icon: 'medal', title: 'Top 30 ranking', detail: 'Google Arcade Program' },
  { icon: 'gitBranch', title: 'Open-source contributor', detail: 'GirlScript Summer of Code (GSSoC)' },
  { icon: 'graduation', title: 'Mobile Dev Cohort', detail: 'ChaiCode · Corizo' },
];
