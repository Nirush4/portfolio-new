export interface BadgeStyle {
  /** Exact Shields.io path segment before the query string */
  badgePath: string;
  logo?: string;
  logoColor?: string;
  labelColor?: string;
  badgeColor?: string;
}

interface BadgeRule {
  keywords: string[];
  style: BadgeStyle;
}

/**
 * Ordered from most specific to most general so strings like
 * "Adobe Photoshop" or "Adobe Premiere Pro" match before "Adobe",
 * and "Azure DevOps (CI/CD)" matches before generic terms.
 */
const BADGE_RULES: BadgeRule[] = [
  // UX/UI og design
  {
    keywords: ['figma'],
    style: {
      badgePath: 'figma-F24E1E',
      logo: 'figma',
      logoColor: 'white',
    },
  },
  {
    keywords: ['photoshop'],
    style: {
      badgePath: 'adobe%20photoshop-31A8FF',
      logo: 'adobe photoshop',
      logoColor: 'white',
    },
  },
  {
    keywords: ['illustrator'],
    style: {
      badgePath: 'adobe%20illustrator-FF9A00',
      logo: 'adobe illustrator',
      logoColor: 'white',
    },
  },
  {
    keywords: ['indesign'],
    style: {
      badgePath: 'Adobe%20InDesign-49021F',
      logo: 'adobeindesign',
      logoColor: 'FF3366',
    },
  },
  {
    keywords: ['adobe xd', 'xd'],
    style: {
      badgePath: 'Adobe%20XD-470137',
      logo: 'Adobe XD',
      logoColor: 'FF61F6',
    },
  },
  {
    keywords: ['premiere'],
    style: {
      badgePath: 'Adobe%20Premiere%20Pro-9999FF',
      logo: 'adobepremierepro',
      logoColor: 'white',
    },
  },
  {
    keywords: ['final cut'],
    style: {
      badgePath: 'Final%20Cut%20Pro-000000',
      logo: 'apple',
      logoColor: 'white',
    },
  },
  {
    keywords: ['adobe creative suite', 'adobe'],
    style: {
      badgePath: 'Adobe-FF0000',
      logo: 'adobe',
      logoColor: 'white',
    },
  },

  // Samarbeid og metodikk
  {
    keywords: ['agile', 'scrum'],
    style: {
      badgePath: 'Agile-Scrum-0052CC',
      logo: 'jirasoftware',
      logoColor: 'white',
    },
  },
  {
    keywords: ['wcag', 'accessibility', 'tilgjengelighet'],
    style: {
      badgePath: 'WCAG-Accessibility-005A9C',
      logo: 'w3c',
      logoColor: 'white',
    },
  },
  {
    keywords: ['github'],
    style: {
      badgePath: 'github-121011',
      logo: 'github',
      logoColor: 'white',
    },
  },
  {
    keywords: ['git'],
    style: {
      badgePath: 'git-F05033',
      logo: 'git',
      logoColor: 'white',
    },
  },
  {
    keywords: ['azure devops', 'azure'],
    style: {
      badgePath: 'Azure_DevOps-0078D7',
      logo: 'azure-devops',
      logoColor: 'white',
    },
  },
  {
    keywords: ['jira'],
    style: {
      badgePath: 'Jira-0052CC',
      logo: 'Jira',
      logoColor: 'white',
    },
  },
  {
    keywords: ['confluence'],
    style: {
      badgePath: 'Confluence-172BF4',
      logo: 'confluence',
      logoColor: 'white',
    },
  },

  // Frontend
  {
    keywords: ['react hook form'],
    style: {
      badgePath: 'React%20Hook%20Form-EC5990',
      logo: 'reacthookform',
      logoColor: 'white',
    },
  },
  {
    keywords: ['react'],
    style: {
      badgePath: 'react-20232a',
      logo: 'react',
      logoColor: '61DAFB',
    },
  },
  {
    keywords: ['typescript', 'ts'],
    style: {
      badgePath: 'typescript-007ACC',
      logo: 'typescript',
      logoColor: 'white',
    },
  },
  {
    keywords: ['javascript', 'js'],
    style: {
      badgePath: 'javascript-323330',
      logo: 'javascript',
      logoColor: 'F7DF1E',
    },
  },
  {
    keywords: ['html'],
    style: {
      badgePath: 'html5-E34F26',
      logo: 'html5',
      logoColor: 'white',
    },
  },
  {
    keywords: ['css'],
    style: {
      badgePath: 'css3-1572B6',
      logo: 'css3',
      logoColor: 'white',
    },
  },
  {
    keywords: ['next'],
    style: {
      badgePath: 'Next-black',
      logo: 'next.js',
      logoColor: 'white',
    },
  },
  {
    keywords: ['tailwind'],
    style: {
      badgePath: 'tailwindcss-38B2AC',
      logo: 'tailwind-css',
      logoColor: 'white',
    },
  },
  {
    keywords: ['redux'],
    style: {
      badgePath: 'redux-593d88',
      logo: 'redux',
      logoColor: 'white',
    },
  },
  {
    keywords: ['zustand'],
    style: {
      badgePath: 'zustand-20232a',
      logo: 'react',
      logoColor: 'white',
    },
  },
  {
    keywords: ['zod'],
    style: {
      badgePath: 'zod-3068b7',
      logo: 'zod',
      logoColor: 'white',
    },
  },
  {
    keywords: ['sass', 'scss'],
    style: {
      badgePath: 'Sass-CC6699',
      logo: 'Sass',
      logoColor: 'white',
    },
  },
  {
    keywords: ['bootstrap'],
    style: {
      badgePath: 'bootstrap-8511FA',
      logo: 'bootstrap',
      logoColor: 'white',
    },
  },
  {
    keywords: ['mantine'],
    style: {
      badgePath: 'Mantine-339AF0',
      logo: 'Mantine',
      logoColor: 'white',
    },
  },
  {
    keywords: ['mui', 'material ui'],
    style: {
      badgePath: 'MUI-0081CB',
      logo: 'mui',
      logoColor: 'white',
    },
  },
  {
    keywords: ['websocket'],
    style: {
      badgePath: 'WebSockets-black',
      logo: 'socket.io',
      badgeColor: '010101',
    },
  },
  {
    keywords: ['vite'],
    style: {
      badgePath: 'vite-646CFF',
      logo: 'vite',
      logoColor: 'white',
    },
  },

  // Testing
  {
    keywords: ['playwright'],
    style: {
      badgePath: 'Playwright-2EAD33',
      logo: 'playwright',
      logoColor: 'white',
    },
  },
  {
    keywords: ['cypress'],
    style: {
      badgePath: 'Cypress-17202C',
      logo: 'cypress',
      logoColor: 'white',
    },
  },
  {
    keywords: ['vitest'],
    style: {
      badgePath: 'Vitest-6E9F18',
      logo: 'vitest',
      logoColor: 'white',
    },
  },
  {
    keywords: ['jest'],
    style: {
      badgePath: 'Jest-C21325',
      logo: 'jest',
      logoColor: 'white',
    },
  },

  // Backend og database
  {
    keywords: ['node'],
    style: {
      badgePath: 'node.js-6DA55F',
      logo: 'node.js',
      logoColor: 'white',
    },
  },
  {
    keywords: ['express'],
    style: {
      badgePath: 'express.js-404d59',
      logo: 'express',
      logoColor: '61DAFB',
    },
  },
  {
    keywords: ['python'],
    style: {
      badgePath: 'Python-3776AB',
      logo: 'python',
      logoColor: 'white',
    },
  },
  {
    keywords: ['flask'],
    style: {
      badgePath: 'Flask-000',
      logo: 'flask',
      logoColor: 'white',
    },
  },
  {
    keywords: ['postgres'],
    style: {
      badgePath: 'PostgreSQL-316192',
      logo: 'postgresql',
      logoColor: 'white',
    },
  },
  {
    keywords: ['mysql'],
    style: {
      badgePath: 'MySQL-4479A1',
      logo: 'mysql',
      logoColor: 'white',
    },
  },
  {
    keywords: ['supabase'],
    style: {
      badgePath: 'Supabase-3ECF8E',
      logo: 'supabase',
      logoColor: 'white',
    },
  },

  // Kunstig intelligens
  {
    keywords: ['ai', 'kunstig intelligens', 'chatgpt', 'copilot'],
    style: {
      badgePath: 'AI_Tools-Code_Gen_%26_Debugging-00A67E',
      logo: 'openai',
      logoColor: 'white',
    },
  },
];

function findBadgeStyle(skill: string): BadgeStyle | undefined {
  const normalized = skill.trim().toLowerCase();
  return BADGE_RULES.find((rule) =>
    rule.keywords.some((kw) => normalized.includes(kw)),
  )?.style;
}

export function hasBadgeMatch(skill: string): boolean {
  return findBadgeStyle(skill) !== undefined;
}

export function buildBadgeSrc(skill: string): string {
  const style = findBadgeStyle(skill);

  if (!style) {
    const fallback = encodeURIComponent(skill.trim().replace(/-/g, '--'));
    return `https://img.shields.io/badge/${fallback}-0C121E?style=for-the-badge&labelColor=1E293B`;
  }

  const params = new URLSearchParams({ style: 'for-the-badge' });
  if (style.logo) params.set('logo', style.logo);
  if (style.logoColor) params.set('logoColor', style.logoColor);
  if (style.labelColor) params.set('labelColor', style.labelColor);
  if (style.badgeColor) params.set('badgeColor', style.badgeColor);

  return `https://img.shields.io/badge/${style.badgePath}?${params.toString()}`;
}
