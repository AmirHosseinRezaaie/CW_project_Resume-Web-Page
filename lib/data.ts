const publicAsset = (path: string) => `${process.env.NODE_ENV === 'production' ? '/CW_project_Resume-Web-Page' : ''}${path}`;

export type ProjectCategory = 'All' | 'Web' | 'AI & Data' | 'Automation' | 'Research';

export type Project = {
  id: number;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  stack: string[];
  accent: string;
  visual: string;
  featured?: boolean;
  year: string;
};

export const projects: Project[] = [
  { id: 1, title: 'Sentiment Intelligence', category: 'AI & Data', description: 'A mock end-to-end platform for collecting, cleaning and understanding customer feedback with machine learning.', stack: ['Python', 'FastAPI', 'NLP', 'PostgreSQL'], accent: '#a7f3d0', visual: 'signal', featured: true, year: '2026' },
  { id: 2, title: 'Building Operations', category: 'Web', description: 'A multi-tenant workspace concept for simplifying residential building operations and resident communication.', stack: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL'], accent: '#c4b5fd', visual: 'building', featured: true, year: '2026' },
  { id: 3, title: 'Community Signals', category: 'Automation', description: 'A research assistant concept for organizing public community signals and turning noisy data into useful insights.', stack: ['Python', 'Telegram API', 'Automation'], accent: '#fcd34d', visual: 'orbit', year: '2026' },
  { id: 4, title: 'Open Source Explorer', category: 'Research', description: 'A structured research workflow for mapping repositories, technical ecosystems and project activity.', stack: ['OSINT', 'Python', 'Data Analysis'], accent: '#93c5fd', visual: 'nodes', year: '2025' },
  { id: 5, title: 'Commerce Experience', category: 'Web', description: 'A responsive commerce interface concept with a clear product journey and thoughtful interaction details.', stack: ['React', 'TypeScript', 'UI/UX'], accent: '#f9a8d4', visual: 'commerce', year: '2025' },
  { id: 6, title: 'Predictive Lab', category: 'AI & Data', description: 'An experimental workspace for exploring datasets, model behavior and visual evaluation workflows.', stack: ['Deep Learning', 'Python', 'Pandas'], accent: '#fdba74', visual: 'model', year: '2025' },
];

export const skillGroups = [
  { name: 'Frontend engineering', description: 'Interfaces that feel fast, clear and considered.', skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Responsive UI', 'Accessibility'] },
  { name: 'Backend & systems', description: 'Reliable APIs and thoughtful data foundations.', skills: ['Python', 'FastAPI', 'REST APIs', 'PostgreSQL', 'SQL', 'Git'] },
  { name: 'AI, data & research', description: 'From raw information to useful intelligence.', skills: ['Machine Learning', 'Deep Learning', 'NLP', 'Data Analysis', 'OSINT', 'Data Visualization'] },
];

export const experience = [
  { period: '2026 — الآن', role: 'مهندسی نرم‌افزار و توسعه محصول', place: 'پروژه‌های مستقل و تیمی', detail: 'طراحی و توسعه‌ی تجربه‌های وب، سرویس‌های داده‌محور و ابزارهای هوشمند.' },
  { period: 'مسیر یادگیری', role: 'مهندسی کامپیوتر', place: 'دانشگاه علم و صنعت ایران', detail: 'ساخت پایه‌ای عمیق در برنامه‌نویسی، حل مسئله و تفکر مهندسی.' },
];

export const contactLinks = [
  { label: 'Telegram', href: 'https://t.me/amirhossein122333', image: publicAsset('/telegram.png'), handle: '@amirhossein122333' },
  { label: 'WhatsApp', href: 'https://wa.me/qr/DXZSKFSOLGCMH1', image: publicAsset('/whatsapp.png'), handle: 'Let’s talk' },
  { label: 'Eitaa', href: 'https://eitaa.com/amirhossein122333', image: publicAsset('/eitaa.png'), handle: '@amirhossein122333' },
];
