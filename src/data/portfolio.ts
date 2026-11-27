export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'violet' | 'cyan';
  items: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  featured?: boolean;
  description: string;
  features: string[];
  technologies: string[];
  highlights: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  institution: string;
  location: string;
  period: string;
  status: 'Current' | 'Completed';
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  accent: 'violet' | 'cyan';
}

export const PERSONAL_INFO = {
  brandLogo: 'IH.',
  name: 'Ihsan Hassan E',
  eyebrow: "HELLO, I'M",
  titles: [
    'Python Developer',
    'Full Stack Developer',
    'AI/ML Enthusiast',
    'Data Analytics Enthusiast',
  ],
  heroDescription:
    "I'm an MCA student and technology enthusiast passionate about building intelligent applications, modern web experiences, and data-driven solutions. I enjoy transforming ideas into practical digital products using Python, modern web technologies, and AI.",
  availability: 'Open to Opportunities',
  location: 'Kerala, India',
  email: 'Ihsanhasaan22@gmail.com',
  phone: '+91 9072165133',
  phoneHref: 'tel:+919072165133',
  linkedin:
    'https://www.linkedin.com/in/ihsan-hasaan-e-57267a250?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: 'https://github.com/Ihsanhassan2004',
  resumePath: '/Ihsan_Hassan_E_Resume.pdf',
  footerTagline: 'Building ideas into meaningful digital experiences.',
  copyright: '© 2026 Ihsan Hassan E. All Rights Reserved.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  title: 'A Little About Me',
  paragraphs: [
    "I'm Ihsan Hassan E, currently pursuing my Master of Computer Applications (MCA) at KMCT College of Engineering, Kerala. I completed my B.Sc. in Computer Science and have a strong interest in software development, artificial intelligence, machine learning, and data analytics.",
    'I enjoy developing responsive web applications, exploring AI-powered solutions, and working with data to solve real-world problems. My goal is to continuously improve my technical skills and build meaningful technology products.',
  ],
  cards: [
    { label: 'Education', value: 'MCA Student', detail: 'KMCT College of Engineering' },
    { label: 'Focus', value: 'Software Development & AI/ML', detail: 'Full Stack & Intelligent Apps' },
    { label: 'Location', value: 'Kerala, India', detail: 'Available for Internships & Roles' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core foundations for backend logic, systems & web UI',
    accent: 'violet',
    items: ['Python', 'Java', 'C', 'SQL', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    subtitle: 'Modern frontend interfaces, REST backends & data pipelines',
    accent: 'cyan',
    items: [
      'React.js',
      'Angular',
      'Flask',
      'Tailwind CSS',
      'REST APIs',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured storage, schema architecture & query optimization',
    accent: 'violet',
    items: ['MySQL', 'SQLite', 'Database Design', 'DBMS'],
  },
  {
    id: 'ai-data',
    title: 'AI & Data Analytics',
    subtitle: 'Predictive modeling, recommendation engines & insights',
    accent: 'cyan',
    items: [
      'Data Analysis',
      'Data Cleaning',
      'Data Preprocessing',
      'Data Visualization',
      'Statistics',
      'Machine Learning',
      'Classification',
      'Recommendation Systems',
      'Generative AI',
    ],
  },
  {
    id: 'bi-tools',
    title: 'BI Tools',
    subtitle: 'Interactive executive dashboards & analytical reporting',
    accent: 'violet',
    items: ['Power BI', 'Tableau', 'Microsoft Excel'],
  },
  {
    id: 'dev-tools',
    title: 'Developer Tools',
    subtitle: 'Version control, notebooks & daily engineering workflow',
    accent: 'cyan',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'PyCharm'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-travel-planner',
    number: '01',
    title: 'AI Travel Planner',
    category: 'AI-Powered Web Application',
    featured: true,
    description:
      'An AI-powered personalized tourism recommendation platform that generates travel plans based on user budget, interests, number of travelers, and trip duration.',
    features: [
      'Personalized destination recommendations',
      'Budget-based itinerary generation',
      'Transportation planning',
      'Travel cost estimation',
      'Hotel and restaurant recommendations',
      'Flask REST API integration',
    ],
    technologies: ['React.js', 'Tailwind CSS', 'Python', 'Flask', 'REST APIs', 'Database'],
    highlights: [
      { label: 'Core Engine', value: 'Personalized AI Itinerary' },
      { label: 'Backend API', value: 'Python + Flask REST' },
      { label: 'Focus', value: 'Budget & Cost Estimation' },
    ],
  },
  {
    id: 'mute-ecommerce',
    number: '02',
    title: 'MUTE – Anti-Energy Drink E-Commerce Website',
    category: 'E-Commerce Website',
    featured: false,
    description:
      'A premium, responsive e-commerce website developed for MUTE, a calm and relaxation-focused drink brand.',
    features: [
      'Modern premium UI',
      'Responsive product pages',
      'User authentication',
      'Shopping functionality',
      'Product browsing experience',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    highlights: [
      { label: 'Brand Feel', value: 'Minimal & Calm Editorial UI' },
      { label: 'Experience', value: 'Responsive Storefront & Cart' },
      { label: 'Auth Flow', value: 'User Authentication' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nest-digital',
    role: 'Full Stack Developer Intern',
    company: 'NeST Digital Academy',
    period: '14 October 2024 – 14 November 2024',
    type: 'Internship',
    responsibilities: [
      'Developed responsive web interfaces using Angular and TypeScript.',
      'Implemented Angular components, routing, services, and data binding.',
      'Integrated frontend applications with REST APIs and database services.',
      'Used Git for version control and team collaboration.',
    ],
    technologies: ['Angular', 'TypeScript', 'REST APIs', 'Database Services', 'Git'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    shortDegree: 'MCA',
    institution: 'KMCT College of Engineering, Kallanthode, Kerala',
    location: 'Kallanthode, Kerala',
    period: '2025 – Present',
    status: 'Current',
    summary:
      'Postgraduate specialization focusing on software engineering, artificial intelligence, machine learning, cloud computing, and modern full-stack architectures.',
  },
  {
    id: 'bsc-cs',
    degree: 'Bachelor of Science in Computer Science',
    shortDegree: 'B.Sc. Computer Science',
    institution: 'SAFI Institute of Advanced Study (SIAS), Vazhayur, Kerala',
    location: 'Vazhayur, Kerala',
    period: '2022 – 2025',
    status: 'Completed',
    summary:
      'Undergraduate foundation in data structures, algorithms, database management systems, Python & Java programming, and web development.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mern-ict',
    title: 'Full Stack Development using MERN',
    issuer: 'ICT Academy of Kerala, in association with KMCT College of Engineering',
    date: 'February 2026',
    badge: 'Full Stack',
    accent: 'violet',
  },
  {
    id: 'cloud-nptel',
    title: 'Cloud Computing',
    issuer: 'NPTEL Elite Certification, IIT Kharagpur via SWAYAM',
    date: 'January–April 2026',
    badge: 'NPTEL Elite',
    accent: 'cyan',
  },
  {
    id: 'data-analytics-google',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    date: 'June 2025',
    badge: 'Data Analytics',
    accent: 'violet',
  },
  {
    id: 'cybersecurity-ibm',
    title: 'What is Cybersecurity?',
    issuer: 'IBM SkillsBuild',
    date: 'January 2025',
    badge: 'Security',
    accent: 'cyan',
  },
];
