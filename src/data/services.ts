import { Bot, BriefcaseBusiness, Globe, Smartphone, Cloud, PenTool, type LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: 'ai-systems',
    number: '01',
    title: 'AI & Intelligent Systems',
    description: 'Make your operations smarter with useful AI, thoughtful automation and connected intelligence.',
    tags: ['AI Agents', 'Automation', 'Machine Learning'],
    icon: Bot,
  },
  {
    id: 'business-software',
    number: '02',
    title: 'Custom Business Software',
    description: 'Turn complex workflows into clear, dependable platforms built around the way you work.',
    tags: ['ERP & CRM', 'Portals', 'Dashboards'],
    icon: BriefcaseBusiness,
  },
  {
    id: 'websites-products',
    number: '03',
    title: 'Websites & Digital Products',
    description: 'Distinctive digital experiences with the speed, usability and foundations to scale.',
    tags: ['Web Apps', 'SaaS', 'E-commerce'],
    icon: Globe,
  },
  {
    id: 'mobile-apps',
    number: '04',
    title: 'Mobile Applications',
    description: 'Useful, intuitive mobile products that bring your services closer to your customers.',
    tags: ['iOS', 'Android', 'Cross-platform'],
    icon: Smartphone,
  },
  {
    id: 'cloud-integrations',
    number: '05',
    title: 'Cloud & Integrations',
    description: 'Secure infrastructure and connected systems that keep your business moving.',
    tags: ['Cloud', 'APIs', 'DevOps'],
    icon: Cloud,
  },
  {
    id: 'design-strategy',
    number: '06',
    title: 'Product Design & Strategy',
    description: 'Find the right problem, shape the experience and give good ideas a clear direction.',
    tags: ['UX/UI', 'Research', 'Prototyping'],
    icon: PenTool,
  },
];
