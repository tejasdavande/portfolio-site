export const profile = {
  name: 'Tejas Davande',
  givenName: 'Tejas',
  familyName: 'Davande',
  title: 'Backend Developer',
  level: 'SDE-II',
  location: 'Mumbai, India',
  email: 'tejasdavande369@gmail.com',
  resume: '/Tejas_Davande_Resume.pdf',
  employer: 'Ink In Caps',
  summary:
    'Backend Developer (SDE-II) in Mumbai with 3+ years building production Node.js, NestJS and TypeScript systems on AWS — payments, media pipelines and AI analysis backends.',
  intro:
    'I build and run production backends: 300+ REST endpoints across 4 NestJS microservices serving 30K+ users at 99.9% uptime, a media service that took 80% of the load off the core server, and AI analysis pipelines on OpenAI, LangChain and Elasticsearch.',
  openTo: 'Backend engineering roles (Node.js / NestJS) · Mumbai or remote',
  links: {
    github: 'https://github.com/tejasdavande',
    linkedin: 'https://www.linkedin.com/in/tejasdavande',
  },
  knowsAbout: [
    'Node.js',
    'NestJS',
    'TypeScript',
    'JavaScript',
    'MongoDB',
    'Redis',
    'BullMQ',
    'AWS',
    'Microservices',
    'REST APIs',
    'Elasticsearch',
    'OpenAI API',
    'LangChain',
    'Stripe',
    'FFmpeg',
  ],
  languages: ['English', 'Hindi', 'Marathi', 'Gujarati'],
};

export const heroRoles = [
  'scalable backend systems',
  'Node.js & NestJS APIs',
  'AWS microservices',
  'payment integrations',
  'AI-powered backends',
];

export const metrics = [
  { value: 3, suffix: '+', label: 'Years building backends' },
  { value: 300, suffix: '+', label: 'REST endpoints in production' },
  { value: 30, suffix: 'K+', label: 'Registered users served' },
  { value: 85, suffix: '%', label: 'API latency cut (8s → 1.5s)' },
];

export const highlights = [
  { value: '99.9%', label: 'uptime across 4 production microservices' },
  { value: '80%', label: 'of core server load moved to a media service' },
  { value: '90%', label: 'fewer emails via a 6-tier notification pipeline' },
  { value: '150+', label: 'live data migrations with zero data loss' },
  { value: '<200ms', label: 'geospatial search across 10K+ locations' },
  { value: '₹8L+', label: 'GMV through Stripe at 98% success' },
];

export type Role = { title: string; period: string };

export type Job = {
  company: string;
  location: string;
  period: string;
  roles: Role[];
  note?: string;
  groups: { heading: string; points: string[] }[];
};

export const experience: Job[] = [
  {
    company: 'Ink In Caps',
    location: 'Mumbai, India',
    period: 'Aug 2023 — Present',
    roles: [
      { title: 'Software Development Engineer II', period: 'Aug 2025 — Present' },
      { title: 'Software Development Engineer I', period: 'Aug 2023 — Jul 2025' },
    ],
    note: 'Product engineering services company — client work across a content creator platform, media & entertainment, pharma and enterprise AI.',
    groups: [
      {
        heading: 'Platform & APIs',
        points: [
          'Built and maintain **300+ REST endpoints** across 4 production microservices serving 30K+ registered users and 800–1,000 concurrent users at peak, at 99.9% uptime.',
          'Cut API latency **85%** (8s → ~1.5s) with async queue processing, MongoDB query optimization and Redis caching.',
          'Designed MongoDB geospatial search returning results in **under 200ms** across 10K+ locations, powering real-time matchmaking and a 7–8% conversion uplift.',
          'Implemented SSO, 2FA/TOTP and CASL role-based access control with **50+ permission rules**.',
          'Migrated a legacy JavaScript monolith to modular NestJS with dependency injection.',
        ],
      },
      {
        heading: 'Media & async processing',
        points: [
          'Split media processing into its own microservice, taking **80%** of the load off the core server and handling 5K+ files per day across images, HLS video and audio.',
          'Moved uploads to a direct-to-S3 pipeline with presigned URLs and multipart transfers up to 5 GB.',
        ],
      },
      {
        heading: 'Payments & notifications',
        points: [
          'Integrated Stripe for Hefty Verse, built for client Hungama — 600+ monthly transactions, **₹8L+ GMV** at 98% success.',
          'Integrated Centrobill and Skrill with chargeback sync, SEPA/IBAN migration and idempotent webhooks guarded by terminal states.',
          'Reduced monthly email volume **90%** (144,800 → 14,600) with a Redis-backed 6-tier notification pipeline and BullMQ digest scheduling on SendGrid.',
        ],
      },
      {
        heading: 'AI backends',
        points: [
          'Built AI analysis backends on OpenAI, LangChain and Deepgram with **sub-second Elasticsearch search**, moving heavy LLM work onto BullMQ workers.',
        ],
      },
      {
        heading: 'Ownership & reliability',
        points: [
          'Ran **150+ live data migrations** with zero data loss using backups, dry runs, bulkWrite and cursor-based iteration.',
          'Ran the full platform solo for **2–3 months** — 4 microservices, AWS infrastructure and production support — then onboarded and trained the incoming backend team.',
          'Added graceful shutdown across services for deploys and auto-scaling scale-in, and purged committed secrets from git history with key rotation.',
        ],
      },
    ],
  },
  {
    company: 'RDC Concrete India Pvt. Ltd.',
    location: 'Mumbai, India',
    period: 'Dec 2020 — May 2023',
    roles: [{ title: 'Operations Officer', period: 'Dec 2020 — May 2023' }],
    groups: [
      {
        heading: 'Operations',
        points: [
          'Maintained 100% system uptime and lowered downtime 50% through monitoring workflows; managed Oracle/DMS procurement tracking across 500+ monthly records.',
        ],
      },
    ],
  },
];

export const education = {
  degree: 'B.E. in Mechanical Engineering',
  school: 'Rajiv Gandhi Institute of Technology, Andheri',
  university: 'University of Mumbai',
  period: 'Aug 2016 — Nov 2020',
  grade: 'CGPA 8.67 / 10',
};

export const community = {
  role: 'Youth Leader',
  org: 'Hariprabodham Foundation',
  url: 'https://www.ihariprabodham.org/',
  since: '2015',
  detail: 'Organizing weekly assemblies for youth development and community engagement.',
};

export type SkillLevel = 'core' | 'production' | 'working';

export const skillLevels: Record<SkillLevel, string> = {
  core: 'Core — daily production use',
  production: 'Used in production',
  working: 'Working knowledge',
};

export const skills: { group: string; icon: string; items: [string, SkillLevel][] }[] = [
  {
    group: 'Languages & Frameworks',
    icon: 'lucide:code-xml',
    items: [
      ['TypeScript', 'core'],
      ['JavaScript (ES6+)', 'core'],
      ['Node.js', 'core'],
      ['NestJS', 'core'],
      ['Express.js', 'production'],
      ['Python', 'working'],
    ],
  },
  {
    group: 'APIs & Real-time',
    icon: 'lucide:zap',
    items: [
      ['REST APIs', 'core'],
      ['Webhooks', 'core'],
      ['WebSockets', 'production'],
      ['Socket.io', 'production'],
    ],
  },
  {
    group: 'Databases & Search',
    icon: 'lucide:database',
    items: [
      ['MongoDB', 'core'],
      ['Geospatial queries', 'core'],
      ['Redis', 'core'],
      ['Elasticsearch', 'production'],
      ['Firebase', 'production'],
      ['PostgreSQL', 'working'],
    ],
  },
  {
    group: 'Queues & Async',
    icon: 'lucide:layers',
    items: [
      ['BullMQ', 'core'],
      ['Event-driven architecture', 'core'],
      ['Agenda.js', 'production'],
      ['RabbitMQ', 'working'],
    ],
  },
  {
    group: 'Cloud & DevOps',
    icon: 'lucide:cloud',
    items: [
      ['AWS S3', 'core'],
      ['AWS EC2', 'core'],
      ['Git', 'core'],
      ['AWS Lambda', 'production'],
      ['AWS SES', 'production'],
      ['ALB & Auto Scaling', 'production'],
      ['CI/CD', 'production'],
      ['PM2', 'production'],
      ['Docker', 'working'],
      ['Route 53', 'working'],
    ],
  },
  {
    group: 'Security & Auth',
    icon: 'lucide:shield-check',
    items: [
      ['JWT', 'core'],
      ['SSO', 'production'],
      ['2FA / TOTP', 'production'],
      ['CASL (RBAC)', 'production'],
      ['HMAC', 'production'],
      ['Argon2', 'production'],
    ],
  },
  {
    group: 'Media Processing',
    icon: 'lucide:film',
    items: [
      ['Sharp', 'core'],
      ['FFmpeg', 'production'],
      ['HLS streaming', 'production'],
      ['ONNX Runtime', 'production'],
    ],
  },
  {
    group: 'AI & LLM',
    icon: 'lucide:brain',
    items: [
      ['OpenAI API', 'production'],
      ['LangChain', 'production'],
      ['Deepgram', 'production'],
      ['Weights & Biases', 'production'],
    ],
  },
  {
    group: 'Payments & Integrations',
    icon: 'lucide:credit-card',
    items: [
      ['SendGrid', 'core'],
      ['Centrobill', 'core'],
      ['Hive Moderation', 'core'],
      ['Stripe', 'production'],
      ['Skrill', 'production'],
      ['WhatsApp Meta API', 'production'],
    ],
  },
  {
    group: 'Architecture',
    icon: 'lucide:network',
    items: [
      ['Microservices', 'core'],
      ['Async processing', 'core'],
      ['Modular monolith', 'production'],
      ['CQRS', 'production'],
      ['API gateway', 'production'],
    ],
  },
];

export const otherProjects = [
  {
    title: 'File Upload Service',
    description: 'AWS multipart upload API with presigned URLs for direct-to-S3 transfers up to 5 GB, cutting server bandwidth.',
    stack: ['AWS S3', 'Multipart', 'Presigned URLs'],
  },
  {
    title: 'Healthcare Data Platform',
    description: "End-to-end encryption with Crypto-TS for sensitive patient data, built for client Dr. Reddy's.",
    stack: ['NestJS', 'Crypto-TS', 'MongoDB'],
  },
  {
    title: 'Serverless Forms',
    description: "AWS Lambda pipeline logging form data to Google Sheets and PDFs to Drive for Ink In Caps' own website — no servers to run.",
    stack: ['AWS Lambda', 'Google APIs'],
  },
  {
    title: 'Voting Application',
    description: 'Node.js voting app with MongoDB, JWT and bcrypt — one vote per user, with an admin view of the count.',
    stack: ['Node.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/tejasdavande/voting',
  },
  {
    title: 'Sampark — Attendance',
    description: 'Attendance system with JWT auth, CRUD for youths and regions, weekly attendance and mentor follow-up APIs.',
    stack: ['Node.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/tejasdavande/Sampark-Online-Attendance',
  },
];
