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

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  startDate?: string;
  location?: string;
  employmentType?: string;
  summary: string;
  highlights: string[];
  projectLinks?: ProjectLink[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  status: string;
}

export interface SiteConfig {
  name: string;
  displayName: string;
  role: string;
  intro: string;
  introDetail: string;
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

// Empty email / resumeUrl / blogUrl / availability render nothing - no broken links.
export const SITE: SiteConfig = {
  name: 'Parakram Kharel',
  displayName: 'Parakram',
  role: 'Backend Developer',
  intro: 'Backend developer working with Python, Go, and AI.',
  introDetail:
    'I build backend systems, connect existing software, and develop practical applications.',
  bio: [
    'I work on backend systems, system integrations, and practical AI applications. I care about writing software that is reliable, maintainable, and useful.',
    'Outside professional work, I build independent projects to explore ideas and solve problems in different areas.',
  ],
  location: 'Kathmandu, Nepal',
  profileImage: '',
  profileImageAlt: '',
  showProfileImage: false,
  email: 'parakramkharel@gmail.com',
  resumeUrl: '',
  blogUrl: '',
  url: 'https://parakram.me',
  description:
    'Portfolio of Parakram Kharel - Backend Developer in Kathmandu working on backend systems, enterprise integration, and practical AI applications.',
  favicon: '/favicon.svg',
  ogImage: '/og-image.png',
  employer: 'Shiv Automation',
  jobTitle: 'Backend Developer',
  startDate: '2025-06',
  experienceSummary:
    'Backend engineering, ERP and legacy-system integration, AI-powered automation, and independent software development.',
  availability: '',
  now: 'Currently: invoice-processing automation and ERP integrations at Shiv Automation.',
  locale: 'en',
  social: [
    { label: 'GitHub', href: 'https://github.com/ParakramK' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/parakramkharel' },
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
    location: 'Kathmandu, Nepal',
    employmentType: 'Full-time',
    summary:
      'Backend development and enterprise integration. I lead the DocAI implementation team, coordinate directly with clients, and support teammates through implementation.',
    highlights: [
      'Built backend APIs and services in Python and Go for enterprise applications, automation, and system integration.',
      'Worked on AI-powered document intelligence and invoice-processing automation, including OCR and Mistral Vision extraction with human review before records reach SAP.',
      'Integrated legacy applications with enterprise systems including SAP Business One and SAP HANA, and continued gatepass/weighbridge work after Saurabh Group became a client.',
      'Optimized MySQL queries over more than 1.35 million records, reducing execution time from 3.66 seconds to 5.38 milliseconds.',
    ],
    projectLinks: [
      { label: 'Document Intelligence', href: '/projects/document-intelligence' },
      { label: 'Gatepass / Weighbridge', href: '/projects/gatepass-weighbridge' },
    ],
  },
  {
    company: 'Saurabh Group',
    role: 'Junior Software Developer',
    period: 'June 2024 - June 2025',
    startDate: '2024-06',
    location: 'Kathmandu, Nepal',
    employmentType: 'Full-time',
    summary:
      'Built internal business software - purchase requisitions, gate operations, and ERP modules - using PHP, Python, and Laravel.',
    highlights: [
      'Developed a Purchase Requisition System for Sarbottam Steels using PHP, Python, and SAP Service Layer.',
      'Built the gatepass and weighbridge workflows for Sarbottam Steels and Laxmi Steels; development continued at Shiv Automation after Saurabh Group became a client.',
      'Worked on Flow ERP implementing customer document approval, task management, and insurance modules in Laravel/PHP.',
    ],
    projectLinks: [
      { label: 'Gatepass / Weighbridge', href: '/projects/gatepass-weighbridge' },
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'Bachelor of Science in Computer Science and Information Technology',
    institution: 'Tribhuvan University',
    status: 'Final-year student - eighth-semester examination pending',
  },
];
