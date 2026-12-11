export interface SocialLink {
  label: string;
  href: string;
  visible?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  visible?: boolean;
}

export interface SkillGroup {
  label: string;
  skills: string[];
  visible?: boolean;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  startDate?: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export interface SiteConfig {
  name: string;
  displayName: string;
  role: string;
  intro: string;
  bio: string[];
  location: string;
  profileImage: string;
  profileImageAlt: string;
  showProfileImage: boolean;
  email: string;
  resumeUrl: string;
  blogUrl: string;
  url: string;
  description: string;
  favicon: string;
  ogImage: string;
  employer: string;
  jobTitle: string;
  startDate: string;
  experienceSummary: string;
  availability: string;
  now: string;
  locale: string;
  social: SocialLink[];
}

// TODO: fill in email, resumeUrl, blogUrl, url, ogImage, and LinkedIn href.
// Empty email / resumeUrl / blogUrl / availability render nothing - no broken links.
export const SITE: SiteConfig = {
  name: 'Parakram Kharel',
  displayName: 'Parakram',
  role: 'Backend Developer',
  intro:
    'I build backend systems, integrate AI into practical workflows, and work on software that needs to be reliable and maintainable.',
  bio: [
    'I work on backend APIs, AI-powered automation, and enterprise system integration - software where reliability and maintainability matter more than novelty.',
    'Most of my work sits between traditional backend engineering and practical AI: document-processing pipelines, LLM integrations that have to behave inside real business workflows, and custom APIs connecting ERP systems like SAP Business One - including backend work against SAP HANA databases - with legacy applications, where the existing system of record stays the source of truth.',
    'On the data side I work across PostgreSQL, MySQL, MongoDB, and Redis: designing schemas, investigating slow queries, and keeping queries and indexes in reasonable shape.',
    'Outside client work I build independent projects end to end - civic issue reporting and IT asset management.',
  ],
  location: 'Kathmandu, Nepal',
  profileImage: '',
  profileImageAlt: '',
  showProfileImage: false,
  email: 'parakramkharel@gmail.com',
  resumeUrl: '',
  blogUrl: '', // TODO: set to real blog URL, e.g. 'https://blog.example.com'
  url: 'https://parakram.me',
  description:
    'Portfolio of Parakram Kharel - Backend Developer in Kathmandu with ~2 years of experience across backend APIs, AI engineering, database design, and enterprise system integration.',
  favicon: '/favicon.svg',
  ogImage: '/og-image.png', // TODO: replace with a real 1200×630 image
  employer: 'Shiv Automation',
  jobTitle: 'Backend Developer',
  startDate: '2025-06',
  experienceSummary:
    'Custom software development, backend APIs, AI-powered automation, and enterprise system integration.',
  availability: '',
  now: 'Currently: invoice-processing automation and ERP integrations at Shiv Automation.',
  locale: 'en',
  social: [
    { label: 'GitHub', href: 'https://github.com/ParakramK' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/parakramkharel' },
    { label: 'BlueSky', href: 'https://bsky.app/profile/parakram.me' },
  ],
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { label: 'Languages', skills: ['Python', 'Go', 'PHP', 'JavaScript'] },
  { label: 'Backend', skills: ['FastAPI', 'Node.js', 'SQLAlchemy', 'Alembic', 'Celery'] },
  { label: 'Data', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'pgvector'] },
  { label: 'AI', skills: ['OCR pipelines', 'Mistral Vision', 'Gemini API'] },
  {
    label: 'Enterprise',
    skills: ['SAP Business One', 'SAP HANA', 'REST APIs', 'Legacy system integration'],
  },
  {
    label: 'Tooling',
    skills: ['Docker', 'Linux', 'Git', 'React', 'TypeScript', 'Tailwind CSS', 'Laravel'],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: 'Shiv Automation',
    role: 'Backend Developer',
    period: 'June 2025 - Present',
    startDate: '2025-06',
    location: 'Nepal',
    summary:
      'Custom software development, backend APIs, AI-powered automation, and enterprise system integration.',
    highlights: [
      'Led an invoice-processing system for Sarbottam Steels handling ~50-60 documents per day, by coordinating client requirements, guiding implementation, and building OCR and Mistral Vision extraction integrated with SAP Business One.',
      'Delivered gatepass/weighbridge systems for two clients by implementing backend workflows and improving MySQL query performance within the operational system.',
      'Built custom backend APIs connecting ERP systems (SAP Business One, SAP HANA) with legacy applications by developing integration workflows across differing data structures and interfaces.',
      'Built backend APIs in Python and Go for enterprise applications, automation, and system integration.',
    ],
  },
];
