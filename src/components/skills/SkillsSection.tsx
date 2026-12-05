import { type JSX } from 'react';
import type { SkillCategory } from '../../types/portfolio';
import { DiagonalDivider } from './DiagonalDivider';
import { CategoryCard } from './CategoryCard';

interface SkillsSectionProps {
  lang: 'NO' | 'EN';
  categories: SkillCategory[];
}

export const SkillsSection = ({
  lang,
  categories,
}: SkillsSectionProps): JSX.Element => {
  return (
    <div
      id='skills'
      lang={lang === 'NO' ? 'nb' : 'en'}
      className='relative w-full font-mono overflow-hidden bg-[#0B1220]'
    >
      <DiagonalDivider direction='top' />

      <section
        className='bg-[#0B1220] py-16 px-6 text-[#B8C4D4] relative z-10'
        aria-labelledby='skills-heading'
      >
        <div className='max-w-6xl mx-auto'>
          <div className='flex items-center gap-4 w-full max-w-md mb-12'>
            <h2
              id='skills-heading'
              className='text-white text-2xl md:text-4xl font-black tracking-tight'
            >
              <span
                className='text-[rgb(237,242,81)] bg-[#0C121E] border border-[#1E293B] px-2 py-0.5 mr-2'
                aria-hidden='true'
              >
                #
              </span>
              {lang === 'NO' ? 'teknologistakk' : 'tech-stack'}
            </h2>
            <div
              className='h-[2px] bg-[#1E293B] flex-grow'
              aria-hidden='true'
            />
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch'>
            {categories.map((category, index) => (
              <CategoryCard
                key={`${category.title}-${index}`}
                category={category}
                lang={lang}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <DiagonalDivider direction='bottom' />
    </div>
  );
};
