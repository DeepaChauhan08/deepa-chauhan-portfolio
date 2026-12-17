
/**
 * Portfolio content for Deepa Chauhan.
 * Edit the details here to update the website.
 */

export const profile = {
  fullName: 'Deepa Chauhan',
  name: 'Deepa Chauhan',
  first: 'Deepa',
  email: 'chauhandeepa179@gmail.com',
  phone: '7318645140',
  location: 'Kolkata, West Bengal, India',
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://www.linkedin.com/in/deepa-chauhan-a7509a2aa/',
    github: 'https://github.com/DeepaChauhan08',
  },
  resume: '/assets/Deepa_Chauhan_Resume.pdf',
  portrait: {
    src: '/assets/deepa.png',
    srcSet: '/assets/deepa.png 720w',
    width: 720,
    height: 720,
    alt: 'Portrait of Deepa Chauhan',
  },
  roles: [
    'AI & ML Enthusiast',
    'Data Analytics Enthusiast',
    'Python Developer',
    'Problem Solver',
  ],
  availability: 'Open to internship opportunities',
  interests: ['Artificial Intelligence', 'Machine Learning', 'Data Analytics'],
};

export const stats = [
  { value: 8.93, decimals: 2, suffix: '', label: 'SGPA, B.Tech CSE AI & ML' },
  { value: 3, decimals: 0, suffix: '', label: 'Academic and personal projects' },
  { value: 3, decimals: 0, suffix: '', label: 'Certifications and workshops' },
  { value: 2028, decimals: 0, suffix: '', label: 'Graduation year' },
];

export const education = [
  {
    school: 'Brainware University',
    place: 'Barasat, West Bengal',
    degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
    period: '2024 — 2028',
    score: 'SGPA 8.93',
  },
  {
    school: 'CBSE — Class XII',
    place: 'Raniganj',
    degree: 'Higher Secondary Education — PCM',
    period: '2021 — 2023',
    score: '64%',
  },
  {
    school: 'ICSE — Class X',
    place: 'Durgapur',
    degree: 'Secondary Education',
    period: '2021',
    score: '82.6%',
  },
];

export type SkillCategory = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    blurb: 'Programming fundamentals and problem-solving with Python and C.',
    skills: ['Python', 'C'],
  },
  {
    id: 'data',
    index: '02',
    title: 'Data Analytics',
    blurb: 'Working with data, analysis libraries and visualisation tools.',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Excel'],
  },
  {
    id: 'databases',
    index: '03',
    title: 'Databases & Querying',
    blurb: 'Relational databases and SQL for storing and working with data.',
    skills: ['SQL', 'MySQL', 'PostgreSQL'],
  },
  {
    id: 'web',
    index: '04',
    title: 'Web Development',
    blurb: 'Building web interfaces with modern frontend technologies.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'core',
    index: '05',
    title: 'Computer Science',
    blurb: 'Core concepts that support software development and engineering.',
    skills: ['DSA', 'OOP', 'DBMS'],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Tools & Platforms',
    blurb: 'Development environments, notebooks and version control.',
    skills: ['Jupyter Notebook', 'Google Colab', 'VS Code', 'Git', 'GitHub'],
  },
];

export const fundamentals = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Problem Solving',
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  motif: 'scan' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'secure-document-management',
    index: '01',
    title: 'Secure Digital Document Management System',
    year: '2026',
    kind: 'Full-Stack · Security · Document Management',
    summary:
      'A team project focused on securely storing, managing and searching legal and investigation documents with controlled access for different users.',
    stack: ['React', 'Django', 'PostgreSQL', 'AES-256', 'JWT'],
    contribution: [
      'Worked on a secure digital document management solution for legal and investigation documents.',
      'The system includes role-based access, document encryption, document tracking and audit logging.',
    ],
    features: [
      'Role-based access control',
      'Secure document storage',
      'Document search and management',
      'Audit logging',
    ],
    metrics: [],
    motif: 'scan',
  },
  {
    id: 'ai-chatbot',
    index: '02',
    title: 'AI Chatbot',
    year: '2026',
    kind: 'Artificial Intelligence · Python · LLM',
    summary:
      'A Python-based chatbot using the LLaMA model to understand conversational context and generate relevant responses.',
    stack: ['Python', 'LLaMA'],
    contribution: [
      'Developed a chatbot using Python and the LLaMA model.',
      'Worked on conversational context handling and response generation.',
    ],
    features: [
      'Conversational interaction',
      'Context handling',
      'AI-generated responses',
    ],
    metrics: [],
    motif: 'flow',
  },
  {
    id: 'handwriting-converter',
    index: '03',
    title: 'Handwriting-to-Digital Text Converter',
    year: '2026',
    kind: 'Python · OCR · Image Processing',
    summary:
      'A project that converts handwritten content from images into editable digital text using image processing and OCR.',
    stack: ['Python', 'OCR', 'Image Processing'],
    contribution: [
      'Worked on converting handwritten text images into digital text.',
      'Used image processing and text recognition to make handwritten content editable.',
    ],
    features: [
      'Handwriting image input',
      'Image processing',
      'Text recognition',
      'Editable digital output',
    ],
    metrics: [],
    motif: 'tenants',
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  place?: string;
  kind: string;
  points: string[];
};

export const timeline: TimelineItem[] = [
  {
    period: '2024 — 2028',
    title: 'B.Tech, Computer Science & Engineering (AI & ML)',
    org: 'Brainware University',
    place: 'Barasat, West Bengal',
    kind: 'Education',
    points: [
      'Pursuing undergraduate studies in Computer Science and Engineering with a specialisation in Artificial Intelligence and Machine Learning.',
      'Current SGPA: 8.93.',
      'Interested in AI, Machine Learning and Data Analytics.',
    ],
  },
  {
    period: '2021 — 2023',
    title: 'Higher Secondary Education — PCM',
    org: 'CBSE',
    place: 'Raniganj',
    kind: 'Education',
    points: ['Completed Class XII with 64%.'],
  },
  {
    period: '2021',
    title: 'Secondary Education',
    org: 'ICSE',
    place: 'Durgapur',
    kind: 'Education',
    points: ['Completed Class X with 82.6%.'],
  },
];

export type Recognition = {
  title: string;
  org: string;
  detail: string;
  kind: string;
  link?: string;
};

export const recognitions: Recognition[] = [
  {
    title: 'Campus-Level Coding Assessment Participant',
    org: 'IBM National Hackathon 2026',
    kind: 'Hackathon',
    detail: 'Participated in the campus-level online coding assessment.',
  },
  {
    title: 'Participant',
    org: 'Tech Fest 2K26',
    kind: 'Technical Event',
    detail: 'Participated in the technical fest held on 11–12 March 2026.',
  },
];

export type Certification = {
  issuer: string;
  name: string;
  link: string;
};

export const certifications: Certification[] = [
  {
    issuer: 'Google Cloud',
    name: 'Introduction to Generative AI Studio',
    link: '',
  },
  {
    issuer: 'Deloitte Australia',
    name: 'Technology Job Simulation',
    link: '',
  },
  {
    issuer: 'Brainware University',
    name: 'Gemini Product Trial and Creative AI Workshop',
    link: '',
  },
];

export const languages = [
  'Hindi — Native',
  'English — Professional Working Proficiency',
  'Bengali — Conversational',
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

/** Which projects use a given skill — used by the Expertise section. */
export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase().replace(/\.js$/, '');

  return projects
    .filter((p) =>
      p.stack.some(
        (t) =>
          t.toLowerCase().replace(/\.js$/, '') === s ||
          (s === 'llms' && t === 'LLaMA') ||
          (s === 'rest apis' && t === 'REST API') ||
          (s === 'docker' && t.startsWith('Docker')),
      ),
    )
    .map((p) => p.title);
}
