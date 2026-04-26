import type { TranslationKey } from '@shared/lib/i18n';

export interface Project {
  id: string;
  title: string;                  // brand name — same in all langs (e.g. EcoMill.uz)
  titleKey?: TranslationKey;      // override when title differs by language
  descKey: TranslationKey;
  impactKey: TranslationKey;
  techStack: string[];
  category: 'web' | 'bot' | 'crm';
  url?: string;
  github?: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'ecomill',
    title: 'EcoMill.uz',
    descKey:   'proj.ecomill.desc',
    impactKey: 'proj.ecomill.impact',
    techStack: ['React', 'TypeScript', 'CSS Modules', 'Node.js'],
    category: 'web',
    url: 'https://ecomill.uz',
    featured: true,
  },
  {
    id: 'ecodrob',
    title: 'EcoDrob.uz',
    descKey:   'proj.ecodrob.desc',
    impactKey: 'proj.ecodrob.impact',
    techStack: ['React', 'Vite', 'TypeScript', 'SEO/Schema.org'],
    category: 'web',
    url: 'https://ecodrob.uz',
    featured: true,
  },
  {
    id: 'uzbrick',
    title: 'UzBrick.uz',
    descKey:   'proj.uzbrick.desc',
    impactKey: 'proj.uzbrick.impact',
    techStack: ['React', 'TypeScript', 'Mantine UI'],
    category: 'web',
    url: 'https://uzbrick.uz',
    featured: true,
  },
  {
    id: 'tg-verification-bot',
    title: 'Telegram Verification Bot',
    titleKey:  'proj.tg-verification-bot.title',
    descKey:   'proj.tg-verification-bot.desc',
    impactKey: 'proj.tg-verification-bot.impact',
    techStack: ['Node.js', 'Telegraf', 'PostgreSQL', 'REST API'],
    category: 'bot',
    featured: false,
  },
  {
    id: 'usoft-crm',
    title: 'Usoft CRM UI',
    titleKey:  'proj.usoft-crm.title',
    descKey:   'proj.usoft-crm.desc',
    impactKey: 'proj.usoft-crm.impact',
    techStack: ['React', 'MUI', 'TypeScript', 'REST API'],
    category: 'crm',
    featured: false,
  },
  {
    id: 'itnavoiy-crm',
    title: 'IT Navoiy CRM',
    titleKey:  'proj.itnavoiy-crm.title',
    descKey:   'proj.itnavoiy-crm.desc',
    impactKey: 'proj.itnavoiy-crm.impact',
    techStack: ['React', 'Vite', 'TypeScript', 'Zustand'],
    category: 'crm',
    featured: false,
  },
];
