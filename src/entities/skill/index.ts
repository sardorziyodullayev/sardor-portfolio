import type { TranslationKey } from '@shared/lib/i18n';

export interface Skill {
  name: string;
  icon: string;           // emoji or short char
  category: 'frontend' | 'backend' | 'tools';
  tag?: 'primary' | 'secondary'; // primary = used daily
}

export interface SkillGroup {
  key:   'frontend' | 'backend' | 'tools';
  icon:  string;
  labelKey: TranslationKey;
  descKey:  TranslationKey;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    key: 'frontend',
    icon: '⬡',
    labelKey: 'skills.group.frontend.label',
    descKey:  'skills.group.frontend.desc',
    skills: [
      { name: 'React 18',     icon: '⚛',  category: 'frontend', tag: 'primary'   },
      { name: 'TypeScript',   icon: 'TS', category: 'frontend', tag: 'primary'   },
      { name: 'JavaScript',   icon: 'JS', category: 'frontend', tag: 'primary'   },
      { name: 'Vite',         icon: '⚡', category: 'frontend', tag: 'primary'   },
      { name: 'Framer Motion',icon: '✦',  category: 'frontend', tag: 'primary'   },
      { name: 'Three.js',     icon: '◈',  category: 'frontend', tag: 'secondary' },
      { name: 'Mantine UI',   icon: '▦',  category: 'frontend', tag: 'primary'   },
      { name: 'MUI',          icon: '▧',  category: 'frontend', tag: 'secondary' },
      { name: 'CSS / SCSS',   icon: '✿',  category: 'frontend', tag: 'primary'   },
      { name: 'Zustand',      icon: '◉',  category: 'frontend', tag: 'primary'   },
    ],
  },
  {
    key: 'backend',
    icon: '◈',
    labelKey: 'skills.group.backend.label',
    descKey:  'skills.group.backend.desc',
    skills: [
      { name: 'Node.js',      icon: '⬡',  category: 'backend', tag: 'primary'   },
      { name: 'Express.js',   icon: '—',  category: 'backend', tag: 'primary'   },
      { name: 'PostgreSQL',   icon: '⛁',  category: 'backend', tag: 'primary'   },
      { name: 'REST API',     icon: '⇄',  category: 'backend', tag: 'primary'   },
      { name: 'Telegraf',     icon: '✈',  category: 'backend', tag: 'secondary' },
    ],
  },
  {
    key: 'tools',
    icon: '✦',
    labelKey: 'skills.group.tools.label',
    descKey:  'skills.group.tools.desc',
    skills: [
      { name: 'Git / GitHub',  icon: '⑂',  category: 'tools', tag: 'primary'   },
      { name: 'Figma',         icon: '◱',  category: 'tools', tag: 'secondary' },
      { name: 'React Query',   icon: '⟳',  category: 'tools', tag: 'primary'   },
      { name: 'Vite',          icon: '⚡', category: 'tools', tag: 'secondary' },
      { name: 'VS Code',       icon: '❮❯', category: 'tools', tag: 'primary'   },
    ],
  },
];

export interface Experience {
  id: string;
  companyKey: TranslationKey;
  roleKey:    TranslationKey;
  periodKey:  TranslationKey;
  highlightKeys: TranslationKey[];
}

export const EXPERIENCE: Experience[] = [
  {
    id: 'usoft',
    companyKey: 'exp.usoft.company',
    roleKey:    'exp.usoft.role',
    periodKey:  'exp.usoft.period',
    highlightKeys: ['exp.usoft.h1', 'exp.usoft.h2', 'exp.usoft.h3'],
  },
  {
    id: 'itnavoiy',
    companyKey: 'exp.itnavoiy.company',
    roleKey:    'exp.itnavoiy.role',
    periodKey:  'exp.itnavoiy.period',
    highlightKeys: ['exp.itnavoiy.h1', 'exp.itnavoiy.h2', 'exp.itnavoiy.h3'],
  },
  {
    id: 'thompson',
    companyKey: 'exp.thompson.company',
    roleKey:    'exp.thompson.role',
    periodKey:  'exp.thompson.period',
    highlightKeys: ['exp.thompson.h1', 'exp.thompson.h2'],
  },
  {
    id: 'freelance',
    companyKey: 'exp.freelance.company',
    roleKey:    'exp.freelance.role',
    periodKey:  'exp.freelance.period',
    highlightKeys: ['exp.freelance.h1', 'exp.freelance.h2', 'exp.freelance.h3'],
  },
];
