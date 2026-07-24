import {
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiNextdotjs, SiVite,
  SiNodedotjs, SiPython, SiFastapi, SiDjango, SiExpress, SiGraphql,
  SiPostgresql, SiMongodb, SiSupabase, SiRedis, SiPrisma, SiDocker,
  SiKubernetes, SiVercel, SiCloudflare, SiGithubactions,
  SiPytorch, SiTensorflow, SiHuggingface, SiLangchain,
  SiGit, SiLinux, SiTerraform, SiThreedotjs, SiFramer, SiHtml5, SiCss,
} from 'react-icons/si';
import {
  FaPython, FaGitAlt, FaAws,
} from 'react-icons/fa';
import { DiDjango } from 'react-icons/di';
import { TbBrandOpenai } from 'react-icons/tb';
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
    id: 'frontend',
    title: 'Frontend',
    icon: SiReact,
    color: 'text-primary',
    glow: 'shadow-glow',
    description: 'Crafting immersive, performant interfaces with modern frameworks.',
    level: 95,
    technologies: [
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Tailwind', icon: SiTailwindcss },
      { name: 'Three.js', icon: SiThreedotjs },
      { name: 'Framer', icon: SiFramer },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: SiNodedotjs,
    color: 'text-success',
    glow: 'shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]',
    description: 'Architecting scalable APIs and distributed services.',
    level: 92,
    technologies: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Python', icon: SiPython },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'Django', icon: DiDjango },
      { name: 'Express', icon: SiExpress },
      { name: 'GraphQL', icon: SiGraphql },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: SiPostgresql,
    color: 'text-accent',
    glow: 'shadow-glow-accent',
    description: 'Designing efficient schemas and resilient data layers.',
    level: 90,
    technologies: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'Redis', icon: SiRedis },
      { name: 'Prisma', icon: SiPrisma },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    icon: FaAws,
    color: 'text-primary',
    glow: 'shadow-glow',
    description: 'Deploying resilient infrastructure on global clouds.',
    level: 85,
    technologies: [
      { name: 'AWS', icon: FaAws },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Cloudflare', icon: SiCloudflare },
      { name: 'Docker', icon: SiDocker },
      { name: 'K8s', icon: SiKubernetes },
    ],
  },
  {
    id: 'ai',
    title: 'AI / ML',
    icon: TbBrandOpenai,
    color: 'text-purple-accent',
    glow: 'shadow-glow-purple',
    description: 'Integrating LLMs and building intelligent features.',
    level: 82,
    technologies: [
      { name: 'OpenAI', icon: TbBrandOpenai },
      { name: 'LangChain', icon: SiLangchain },
      { name: 'PyTorch', icon: SiPytorch },
      { name: 'HuggingFace', icon: SiHuggingface },
      { name: 'TensorFlow', icon: SiTensorflow },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    icon: SiGithubactions,
    color: 'text-success',
    glow: 'shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)]',
    description: 'Automating pipelines and keeping systems observable.',
    level: 80,
    technologies: [
      { name: 'CI/CD', icon: SiGithubactions },
      { name: 'Terraform', icon: SiTerraform },
      { name: 'Docker', icon: SiDocker },
      { name: 'Linux', icon: SiLinux },
      { name: 'Git', icon: SiGit },
    ],
  },
];

export const skillChips = [
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Python', icon: FaPython },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'Django', icon: DiDjango },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Tailwind', icon: SiTailwindcss },
  { name: 'Three.js', icon: SiThreedotjs },
  { name: 'Framer', icon: SiFramer },
  { name: 'Docker', icon: SiDocker },
  { name: 'AWS', icon: FaAws },
  { name: 'Vite', icon: SiVite },
  { name: 'GraphQL', icon: SiGraphql },
  { name: 'Git', icon: FaGitAlt },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'CSS3', icon: SiCss },
  { name: 'JavaScript', icon: SiJavascript },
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
    id: 'nimbus',
    name: 'Nimbus Cloud Console',
    tagline: 'Unified control plane for multi-cloud infrastructure.',
    category: 'SaaS Platform',
    year: '2025',
    problem:
      'Engineering teams juggle fragmented dashboards across AWS, GCP and Azure — wasting hours correlating logs and costs.',
    solution:
      'A single-pane console with unified billing, real-time resource health, and one-click provisioning across all three clouds.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    features: [
      'Real-time multi-cloud resource map',
      'Unified cost analytics & forecasting',
      'Role-based access with audit trails',
      'Infrastructure-as-code templates',
    ],
    results: [
      { label: 'Cost reduction', value: '38%' },
      { label: 'Deploy time', value: '6x faster' },
      { label: 'Active teams', value: '120+' },
    ],
    liveUrl: 'https://example.com/nimbus',
    githubUrl: 'https://github.com/example/nimbus',
    gradient: 'from-primary/30 via-accent/20 to-transparent',
    accentColor: '#3B82F6',
  },
  {
    id: 'atlas',
    name: 'Atlas ERP Suite',
    tagline: 'Modular ERP for fast-moving manufacturing firms.',
    category: 'Enterprise ERP',
    year: '2024',
    problem:
      'A mid-size manufacturer tracked inventory, HR and finance across spreadsheets and three legacy systems with no shared truth.',
    solution:
      'A modular ERP with inventory, HR, finance and production modules sharing a single real-time data core and event bus.',
    techStack: ['Python', 'Django', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    features: [
      'Real-time inventory across 7 warehouses',
      'Automated payroll & compliance reports',
      'Production scheduling with Gantt view',
      'Role dashboards for 9 departments',
    ],
    results: [
      { label: 'Manual work', value: '-72%' },
      { label: 'Order accuracy', value: '99.4%' },
      { label: 'Modules shipped', value: '11' },
    ],
    liveUrl: 'https://example.com/atlas',
    githubUrl: 'https://github.com/example/atlas',
    gradient: 'from-success/30 via-primary/20 to-transparent',
    accentColor: '#10B981',
  },
  {
    id: 'lumen',
    name: 'Lumen Analytics',
    tagline: 'Product analytics with AI-generated insights.',
    category: 'AI / Analytics',
    year: '2024',
    problem:
      'Product teams drowned in dashboards but still could not answer “why are users churning?” without analyst help.',
    solution:
      'An analytics platform that auto-segments funnels and surfaces churn drivers using an LLM reasoning layer over event data.',
    techStack: ['Next.js', 'FastAPI', 'Python', 'ClickHouse', 'OpenAI', 'Kubernetes'],
    features: [
      'Natural-language insight generation',
      'Auto-segmented funnel breakdowns',
      'Anomaly detection on KPIs',
      'Slack & email digest automation',
    ],
    results: [
      { label: 'Insight latency', value: '<3s' },
      { label: 'Churn flagged', value: '2 weeks early' },
      { label: 'DAU lift', value: '+24%' },
    ],
    liveUrl: 'https://example.com/lumen',
    githubUrl: 'https://github.com/example/lumen',
    gradient: 'from-purple-accent/30 via-accent/20 to-transparent',
    accentColor: '#8B5CF6',
  },
  {
    id: 'forge',
    name: 'Forge DevOps Pipeline',
    tagline: 'Zero-config CI/CD for monorepo teams.',
    category: 'Developer Tooling',
    year: '2023',
    problem:
      'A 40-engineer team waited 25 minutes per PR build and fought YAML configs across 14 microservices.',
    solution:
      'A monorepo-aware pipeline with remote caching, affected-package detection and preview deployments per PR.',
    techStack: ['TypeScript', 'Node.js', 'Turborepo', 'Docker', 'AWS', 'GitHub Actions'],
    features: [
      'Remote build caching (90% hit rate)',
      'Affected-package smart rebuilds',
      'Ephemeral preview environments',
      'Slack deploy approvals',
    ],
    results: [
      { label: 'Build time', value: '-81%' },
      { label: 'Cache hit rate', value: '90%' },
      { label: 'Deploys / day', value: '40+' },
    ],
    liveUrl: 'https://example.com/forge',
    githubUrl: 'https://github.com/example/forge',
    gradient: 'from-accent/30 via-primary/20 to-transparent',
    accentColor: '#06B6D4',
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
    features: ['React / Next.js', 'SSR & ISR', 'Core Web Vitals', 'Design systems'],
    icon: SiReact,
    accent: 'from-primary to-accent',
  },
  {
    id: 'api',
    title: 'Backend APIs',
    description: 'Robust, well-documented REST and GraphQL APIs with strong typing.',
    features: ['FastAPI / Django', 'Auth & RBAC', 'Rate limiting', 'OpenAPI docs'],
    icon: SiFastapi,
    accent: 'from-success to-primary',
  },
  {
    id: 'erp',
    title: 'ERP Development',
    description: 'Modular ERP systems tailored to manufacturing and operations.',
    features: ['Inventory & HR', 'Finance module', 'Audit trails', 'Role dashboards'],
    icon: SiDjango,
    accent: 'from-primary to-purple-accent',
  },
  {
    id: 'dashboards',
    title: 'Dashboard Development',
    description: 'Real-time dashboards that turn raw data into decisions.',
    features: ['WebSocket live data', 'Charts & funnels', 'Export & reports', 'Dark UI'],
    icon: SiGraphql,
    accent: 'from-accent to-primary',
  },
  {
    id: 'database',
    title: 'Database Design',
    description: 'Schemas, indexes and migrations engineered for growth.',
    features: ['PostgreSQL tuning', 'Row-level security', 'Migrations', 'Caching layers'],
    icon: SiPostgresql,
    accent: 'from-purple-accent to-accent',
  },
  {
    id: 'ai',
    title: 'AI Integration',
    description: 'Ship LLM-powered features with evals, guardrails and observability.',
    features: ['RAG pipelines', 'Function calling', 'Eval harnesses', 'Cost controls'],
    icon: TbBrandOpenai,
    accent: 'from-purple-accent to-primary',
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
    id: 'student',
    year: '2018',
    title: 'The First Spark',
    description:
      'Curious about how websites worked, I wrote my first lines of Python and fell in love with building things that run.',
    icon: SiPython,
  },
  {
    id: 'python',
    year: '2019',
    title: 'Learning Python',
    description:
      'Deep-dived into Python — automation scripts, web crawlers and small CLI tools that solved real problems for friends.',
    icon: FaPython,
  },
  {
    id: 'intern',
    year: '2020',
    title: 'First Internship',
    description:
      'Joined a startup as a backend intern. Shipped my first production endpoint and learned what “on-call” really means.',
    icon: SiNodedotjs,
  },
  {
    id: 'backend',
    year: '2021',
    title: 'Backend Development',
    description:
      'Built and scaled Django and FastAPI services handling millions of requests. Fell in love with clean architecture.',
    icon: SiFastapi,
  },
  {
    id: 'fullstack',
    year: '2022',
    title: 'Full Stack Development',
    description:
      'Crossed over to the frontend. Combined React, TypeScript and design sensibility to ship complete products.',
    icon: SiReact,
  },
  {
    id: 'saas',
    year: '2024',
    title: 'Building SaaS Platforms',
    description:
      'Led end-to-end delivery of multi-tenant SaaS products — from schema to CI/CD to dashboards and billing.',
    icon: FaAws,
  },
  {
    id: 'future',
    year: 'Beyond',
    title: 'Future Goals',
    description:
      'Exploring AI-native product development, open-source contributions and mentoring the next wave of builders.',
    icon: TbBrandOpenai,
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
    role: 'Lead Full Stack Engineer',
    company: 'Nimbus Labs',
    period: '2023 — Present',
    location: 'Remote',
    description:
      'Leading a small team building a multi-tenant cloud management platform used by 120+ engineering teams.',
    highlights: [
      'Cut cloud spend 38% with unified cost analytics',
      'Architected event-driven multi-cloud sync engine',
      'Mentored 4 engineers and set the frontend standards',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    id: 'exp-2',
    role: ' Backend Engineer',
    company: 'Atlas Systems',
    period: '2021 — 2023',
    location: 'Hybrid · Bangalore',
    description:
      'Owned the core ERP modules — inventory, finance and production — serving 9 departments across 7 warehouses.',
    highlights: [
      'Reduced manual ops by 72% via automation',
      'Designed real-time inventory sync across warehouses',
      'Shipped 11 modules on a shared event bus',
    ],
    stack: ['Python', 'Django', 'Redis', 'Docker'],
  },
  {
    id: 'exp-3',
    role: 'Full Stack Developer',
    company: 'Lumen AI',
    period: '2020 — 2021',
    location: 'Remote',
    description:
      'Built the analytics dashboard and the LLM insight layer that auto-explains churn and funnel drops in plain language.',
    highlights: [
      'Shipped NL-to-insight feature used by 50+ PMs',
      'Built anomaly detection on streaming KPIs',
      'Improved dashboard load time by 60%',
    ],
    stack: ['Next.js', 'FastAPI', 'ClickHouse', 'OpenAI'],
  },
  {
    id: 'exp-4',
    role: 'Backend Intern',
    company: 'QuickShip',
    period: '2020',
    location: 'Bangalore',
    description:
      'First production role. Owned shipping-rate APIs and learned what it means to be on-call for real customers.',
    highlights: [
      'Shipped carrier-rate aggregation endpoint',
      'Wrote first integration tests for the team',
      'Cut p95 latency of rates API from 800ms to 210ms',
    ],
    stack: ['Python', 'Django', 'PostgreSQL'],
  },
];

export const githubStats = {
  username: 'alexrivera',
  repos: 87,
  followers: 1240,
  following: 180,
  stars: 3420,
  contributions: 1842,
  topLanguages: [
    { name: 'TypeScript', value: 38, color: '#3178C6' },
    { name: 'Python', value: 31, color: '#3776AB' },
    { name: 'JavaScript', value: 14, color: '#F7DF1E' },
    { name: 'Rust', value: 8, color: '#DEA584' },
    { name: 'Go', value: 6, color: '#00ADD8' },
    { name: 'Other', value: 3, color: '#94A3B8' },
  ],
  repos_list: [
    { name: 'nimbus-console', stars: 845, forks: 112, lang: 'TypeScript' },
    { name: 'atlas-erp', stars: 612, forks: 89, lang: 'Python' },
    { name: 'lumen-analytics', stars: 538, forks: 74, lang: 'TypeScript' },
    { name: 'forge-pipeline', stars: 421, forks: 58, lang: 'TypeScript' },
    { name: 'tiny-rag', stars: 318, forks: 41, lang: 'Python' },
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
