export type LangKey = 'NO' | 'EN';

export const UI_COPY: Record<
  LangKey,
  {
    sectionHeading: string;
    skillsWord: string;
    categorySubLabel: string;
  }
> = {
  NO: {
    sectionHeading: 'teknologistakk',
    skillsWord: 'ferdigheter',
    categorySubLabel: 'Kategori',
  },
  EN: {
    sectionHeading: 'tech-stack',
    skillsWord: 'skills',
    categorySubLabel: 'Category',
  },
};

const CATEGORY_TITLES: Record<string, Record<LangKey, string>> = {
  frontend: { NO: 'Frontend', EN: 'Frontend' },
  'samarbeid og metodikk': {
    NO: 'Samarbeid og metodikk',
    EN: 'Collaboration & Methodology',
  },
  'collaboration & methodology': {
    NO: 'Samarbeid og metodikk',
    EN: 'Collaboration & Methodology',
  },
  testing: { NO: 'Testing', EN: 'Testing' },
  'backend og database': {
    NO: 'Backend og database',
    EN: 'Backend & Database',
  },
  'backend & database': {
    NO: 'Backend og database',
    EN: 'Backend & Database',
  },
  'ux/ui og design': { NO: 'UX/UI og design', EN: 'UX/UI & Design' },
  'ux/ui & design': { NO: 'UX/UI og design', EN: 'UX/UI & Design' },
  'kunstig intelligens': {
    NO: 'Kunstig intelligens',
    EN: 'Artificial Intelligence',
  },
  'artificial intelligence': {
    NO: 'Kunstig intelligens',
    EN: 'Artificial Intelligence',
  },
};

export function resolveCategoryTitle(rawTitle: string, lang: LangKey): string {
  return CATEGORY_TITLES[rawTitle.trim().toLowerCase()]?.[lang] ?? rawTitle;
}

export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
