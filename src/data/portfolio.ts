import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiNodedotjs, SiPython, SiFastapi,
  SiDjango, SiPostgresql, SiSqlite, SiRedis, SiDocker, SiGithub,
  SiOpencv, SiNumpy,
} from 'react-icons/si';
import {
  FaGitAlt,
} from 'react-icons/fa';
import { TbBrandVscode } from 'react-icons/tb';
import type { IconType } from 'react-icons';

export type SkillCategory = {
  id: string;
  title: string;
  icon: IconType;
  color: string;
  glow: string;
  description: string;
  level: number;
  technologies: { name: string; icon: IconType }[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: SiPython,
    color: 'text-primary',
    glow: 'shadow-glow',
    description: 'Core languages used for building logic, backend services, and structures.',
    level: 90,
    technologies: [
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    icon: SiReact,
    color: 'text-purple-accent',
    glow: 'shadow-glow-purple',
    description: 'Frameworks and communication protocols for front-end and back-end web systems.',
    level: 88,
    technologies: [
      { name: 'React.js', icon: SiReact },
      { name: 'Django', icon: SiDjango },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'Node.js', icon: SiNodedotjs },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: SiPostgresql,
    color: 'text-accent',
    glow: 'shadow-glow-accent',
    description: 'Relational databases and in-memory caches designed for persistent data.',
    level: 85,
    technologies: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'SQLite', icon: SiSqlite },
      { name: 'Redis', icon: SiRedis },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Infrastructure',
    icon: SiDocker,
    color: 'text-success',
    glow: 'shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]',
    description: 'Environment containment, version control, and development environments.',
    level: 85,
    technologies: [
      { name: 'Docker', icon: SiDocker },
      { name: 'Git & GitHub', icon: SiGithub },
      { name: 'VS Code', icon: TbBrandVscode },
    ],
  },
];

export const skillChips = [
  { name: 'Python', icon: SiPython },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'React.js', icon: SiReact },
  { name: 'Django', icon: SiDjango },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'SQLite', icon: SiSqlite },
  { name: 'Redis', icon: SiRedis },
  { name: 'Docker', icon: SiDocker },
  { name: 'Git', icon: FaGitAlt },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'CSS3', icon: SiCss },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  results: { label: string; value: string }[];
  liveUrl: string;
  githubUrl: string;
  gradient: string;
  accentColor: string;
};

export const projects: Project[] = [
  {
    id: 'atm-security',
    name: 'Cardless ATM System',
    tagline: 'Triple-layer security cash withdrawal system.',
    category: 'IoT & Security',
    year: '2025',
    problem:
      'Traditional card-based ATM withdrawals suffer from vulnerability to skimming, theft, and physical card cloning.',
    solution:
      'A keyless cash-out flow integrating OTP, mobile authorization, and biometric/facial recognition as three independent layers interfacing Raspberry Pi with a Django backend.',
    techStack: ['Python', 'Django', 'SQLite', 'IoT', 'Raspberry Pi'],
    features: [
      'OTP secondary authentication code',
      'Mobile app transaction validation request',
      'Face & biometric verification node',
      'Secure hardware-software bridge',
    ],
    results: [
      { label: 'Security layers', value: '3' },
      { label: 'Skimming vulnerability', value: '0%' },
      { label: 'Hardware Response', value: '<2.5s' },
    ],
    liveUrl: 'https://github.com/shlokthete/cardless-atm',
    githubUrl: '',
    gradient: 'from-primary/30 via-accent/20 to-transparent',
    accentColor: '#3B82F6',
  },
  {
    id: 'django-chat',
    name: 'Real-Time Chat App',
    tagline: 'Instant one-to-one and group messaging.',
    category: 'Web Application',
    year: '2024',
    problem:
      'Legacy web patterns rely on polling, adding heavy server load and lag for simple peer messaging.',
    solution:
      'A real-time messaging application with persistent chat history built on Django Channels, WebSockets.',
    techStack: ['Python', 'Django', 'Django Channels', 'WebSocket', 'SQLite', 'Redis'],
    features: [
      'Bidirectional real-time message delivery',
      'Interactive group chat creation',
      'Persistent chat database schema',
      'Typing and user online presence',
    ],
    results: [
      { label: 'Message latency', value: '<100ms' },
      { label: 'Delivery guarantee', value: '99.9%' },
      { label: 'Concurrent sessions', value: '500+' },
    ],
    liveUrl: 'https://github.com/shlokthete/django-channels-chat',
    githubUrl: 'https://github.com/ByteShlok/Django-based-Chat-App.git',
    gradient: 'from-success/30 via-primary/20 to-transparent',
    accentColor: '#10B981',
  },
  {
    id: 'opencv-interactive',
    name: 'Virtual Interactive OpenCV',
    tagline: 'Touchless gesture-based control interface.',
    category: 'Computer Vision',
    year: '2024',
    problem:
      'Physical control peripherals can be non-hygienic or inaccessible for large remote display setups.',
    solution:
      'A real-time video processing pipeline utilizing OpenCV to detect hand gestures and map coordinates to screen system actions.',
    techStack: ['Python', 'OpenCV', 'NumPy'],
    features: [
      'Real-time hand tracking and keypoint detection',
      'Custom gesture action triggers',
      'Interactive volume & screen cursor controller',
      'Noise filtering for stable coordinate streams',
    ],
    results: [
      { label: 'Gesture detection rate', value: '98%' },
      { label: 'Processing speed', value: '30 FPS' },
      { label: 'Signal latency', value: '<50ms' },
    ],
    liveUrl: 'https://github.com/shlokthete/opencv-gesture-system',
    githubUrl: 'https://github.com/ByteShlok/OpenCV-Based-Virtual-Interactive-System.git',
    gradient: 'from-purple-accent/30 via-accent/20 to-transparent',
    accentColor: '#8B5CF6',
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: IconType;
  accent: string;
};

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Production web apps engineered for scale, speed and search visibility.',
    features: ['React.js / Frontend', 'Real-time WebSocket', 'Core Web Vitals', 'Design systems'],
    icon: SiReact,
    accent: 'from-primary to-accent',
  },
  {
    id: 'api',
    title: 'Backend APIs',
    description: 'Robust, well-documented REST APIs with strong typing and scalability.',
    features: ['Django / FastAPI', 'Auth & RBAC', 'Database migrations', 'OpenAPI documentation'],
    icon: SiFastapi,
    accent: 'from-success to-primary',
  },
  {
    id: 'erp',
    title: 'ERP Development',
    description: 'Modular ERP systems tailored to operations, education, and healthcare.',
    features: ['Multi-tenant workflow', 'Billing & management', 'Audit logging', 'Role dashboards'],
    icon: SiDjango,
    accent: 'from-primary to-purple-accent',
  },
];

export type JourneyStep = {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: IconType;
};

export const journey: JourneyStep[] = [
  {
    id: 'first-spark',
    year: '2021',
    title: 'The First Spark',
    description:
      'Started my coding journey — curious about how software works, I wrote my first lines of Python and HTML, quickly falling in love with the idea of building things from scratch.',
    icon: SiPython,
  },
  {
    id: 'foundations',
    year: '2022',
    title: 'Building Foundations',
    description:
      'Deepened my knowledge of Python, web fundamentals, and data structures. Built small scripts, automation tools, and CLI utilities that solved real everyday problems.',
    icon: SiPython,
  },
  {
    id: 'opencv-project',
    year: '2023',
    title: 'Virtual Interactive System',
    description:
      'Built a touchless gesture-control interface using Python and OpenCV — my first hands-on project that combined computer vision with real-world interaction, detecting hand gestures to control screen actions.',
    icon: SiOpencv,
  },
  {
    id: 'chat-app',
    year: '2023',
    title: 'Real-Time Chat App',
    description:
      'Developed a full-featured real-time messaging application using Django Channels, WebSockets. This personal project pushed me deep into backend architecture and asynchronous communication.',
    icon: SiDjango,
  },
  {
    id: 'internship',
    year: '2024',
    title: 'Python Developer Intern',
    description:
      'Completed an internship at CodeSprint Technology where I built desktop applications using Python and Tkinter — including a Live Currency Converter, Quote Fetcher, and Anagram Checker — while deepening my REST API integration skills.',
    icon: SiPython,
  },
  {
    id: 'final-project',
    year: '2025',
    title: 'Cardless ATM System — Final Year Project',
    description:
      'Designed and built a triple-layer security ATM system as my final year academic project. It integrates OTP, mobile authorization, and facial recognition using Raspberry Pi and a Django backend — eliminating physical card dependency entirely.',
    icon: SiDjango,
  },
  {
    id: 'lume',
    year: '2025 — Now',
    title: 'Full-Stack Developer at Lume Software',
    description:
      'Currently building production-grade SaaS platforms at Lume Software — developing React frontends, Python/Django backends, live WebRTC classrooms, and multi-tenant ERP systems for education and enterprise clients.',
    icon: SiReact,
  },
];

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Full-Stack Developer',
    company: 'Lume Software Private Limited',
    period: 'Oct 2025 — Present',
    location: 'Mumbai, India',
    description:
      'Own end-to-end features, React front ends, and Python backend services for education and enterprise SaaS products.',
    highlights: [
      'Built HurshBin live learning platform, owning authentication, session state, and backend APIs.',
      'Integrated WebRTC and WebSockets to enable live audio/video classroom collaboration, containerized via Docker and Redis.',
      'Developed SarthiERP, a multi-tenant education/healthcare SaaS, designing REST APIs, access control, and dynamic workflow modules.',
      'Contributed to the SBI Template & Report Tool, automating reports and replacing legacy manual document parsing.',
    ],
    stack: ['React', 'Python', 'Django', 'WebRTC', 'WebSocket', 'Docker', 'Redis'],
  },
  {
    id: 'exp-2',
    role: 'Python Developer (Intern)',
    company: 'CodeSprint Technology',
    period: 'Jul 2024 — Aug 2024',
    location: 'Mumbai, India',
    description:
      'Built standalone desktop tools consuming public REST APIs under a fast-paced internship framework.',
    highlights: [
      'Developed Live Digital Clock, Anagram Checker, Quote Fetcher, and Live Currency Converter using Tkinter.',
      'Engineered clean REST client integrations for parsing real-time API responses.',
      'Practiced core Python application layout, state tracking, and asynchronous event loops in Tkinter.',
    ],
    stack: ['Python', 'Tkinter', 'REST APIs'],
  },
];

export const githubStats = {
  username: 'shlokthete',
  repos: 24,
  followers: 48,
  following: 32,
  stars: 12,
  contributions: 520,
  topLanguages: [
    { name: 'Python', value: 58, color: '#3776AB' },
    { name: 'JavaScript', value: 28, color: '#F7DF1E' },
    { name: 'HTML', value: 8, color: '#E34F26' },
    { name: 'CSS', value: 6, color: '#1572B6' },
  ],
  repos_list: [
    { name: 'cardless-atm', stars: 4, forks: 1, lang: 'Python' },
    { name: 'django-channels-chat', stars: 3, forks: 2, lang: 'Python' },
    { name: 'opencv-gesture-system', stars: 3, forks: 1, lang: 'Python' },
  ],
};

// 7 rows x 52 weeks contribution heatmap (simulated realistic pattern)
export function buildContributionGrid(): number[][] {
  const grid: number[][] = [];
  // deterministic pseudo-random for stable SSR + hydration
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let w = 0; w < 52; w++) {
    const week: number[] = [];
    for (let d = 0; d < 7; d++) {
      const r = rand();
      const base = r < 0.35 ? 0 : r < 0.6 ? 1 : r < 0.8 ? 2 : r < 0.93 ? 3 : 4;
      // streak bursts
      const burst = w > 20 && w < 32 ? 1 : 0;
      week.push(Math.min(4, base + (burst && r > 0.5 ? 1 : 0)));
    }
    grid.push(week);
  }
  return grid;
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];
