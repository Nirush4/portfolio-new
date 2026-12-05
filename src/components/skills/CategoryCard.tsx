import { type JSX } from 'react';
import type { SkillCategory } from '../../types/portfolio';
import { buildBadgeSrc } from './skillBadges';

interface CategoryCardProps {
  category: SkillCategory;
  lang: 'NO' | 'EN';
  index: number;
}

const DESIGN_EXTRA_SKILLS = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe InDesign',
  'Adobe XD',
  'Adobe Premiere Pro',
  'Final Cut Pro',
];

const EXTRA_SKILLS_BY_SLUG: Record<string, string[]> = {
  'ux-ui-design-additional-strength': DESIGN_EXTRA_SKILLS,
  'ux-ui-design-tilleggsstyrke': DESIGN_EXTRA_SKILLS,
  'ux-ui-og-design': DESIGN_EXTRA_SKILLS,
  'ux-ui-design': DESIGN_EXTRA_SKILLS,
};

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function CategoryCard({
  category,
  lang,
  index,
}: CategoryCardProps): JSX.Element {
  const slug = toSlug(category.title) || `category-${index}`;
  const headingId = `skill-category-${slug}-${index}`;
  const extraSkills = EXTRA_SKILLS_BY_SLUG[slug] ?? [];
  const mergedSkills = Array.from(
    new Set([...category.skills, ...extraSkills]),
  );

  return (
    <article
      aria-labelledby={headingId}
      className='bg-[#121A2C] border border-[#1E293B] rounded-none overflow-hidden shadow-xl hover:border-[rgb(237,242,81)]/80 focus-within:ring-2 focus-within:ring-[rgb(237,242,81)] motion-safe:transition-colors flex flex-col'
    >
      <div className='px-4 py-3 bg-[#0C121E] border-b border-[#1E293B] flex items-center gap-2'>
        <span className='flex gap-1.5' aria-hidden='true'>
          <span className='w-2.5 h-2.5 bg-[#FF5F56]/80 inline-block' />
          <span className='w-2.5 h-2.5 bg-[#FFBD2E]/80 inline-block' />
          <span className='w-2.5 h-2.5 bg-[#27C93F]/80 inline-block' />
        </span>
        <h3
          id={headingId}
          className='text-white text-xs font-bold tracking-wider ml-1'
        >
          {slug}.tsx
        </h3>
      </div>

      <div className='p-5 bg-[#121A2C] text-xs leading-relaxed flex-1'>
        <p className='text-[#B8C4D4] mb-4 flex items-center gap-2 font-bold tracking-wider text-[11px]'>
          <span className='text-[rgb(237,242,81)]' aria-hidden='true'>
            //
          </span>
          <span className='sr-only'>
            {lang === 'NO' ? 'Kategori' : 'Category'}:{' '}
          </span>
          <span>{category.subTitle}</span>
        </p>

        <ul
          aria-label={`${category.title} ${
            lang === 'NO' ? 'ferdigheter' : 'skills'
          }`}
          className='flex flex-wrap gap-2 m-0 p-0 list-none'
        >
          {mergedSkills.map((skill) => (
            <li
              key={`${category.title}-${skill}`}
              className='inline-flex items-center'
            >
              <img
                src={buildBadgeSrc(skill)}
                alt={skill}
                loading='lazy'
                decoding='async'
                className='h-6 md:h-7 w-auto border border-[#1E293B] motion-safe:transition-colors'
              />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
