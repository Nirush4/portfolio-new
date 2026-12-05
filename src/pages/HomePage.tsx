import { useEffect, type JSX } from 'react';
import { Hero } from '../components/Hero';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { SkillsSection } from '../components/skills/SkillsSection';
import { AboutSection } from '../components/AboutSection';

import {
  getLocalizedSkills,
  type translations,
} from '../constants/translations';
import { FRONTEND_PROJECTS, GRAPHIC_PROJECTS } from '../data/projectsData';

import { ExperienceSection } from '../components/Experience/ExperienceSection';
import { HonorsAwards } from '../components/HonorsAwards';
import { ContactSection } from '../components/ContactSection';

interface HomeProps {
  lang: 'NO' | 'EN';
  t: (typeof translations)['NO'];
}

export const Home = ({ lang, t }: HomeProps): JSX.Element => {
  const categories = getLocalizedSkills(lang);

  useEffect(() => {
    if (window.location.hash === '#projects') {
      setTimeout(() => {
        const element = document.getElementById('projects');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <>
      <Hero lang={lang} t={t} />
      <ProjectsSection
        lang={lang}
        frontendProjects={FRONTEND_PROJECTS}
        graphicProjects={GRAPHIC_PROJECTS}
      />
      <ExperienceSection lang={lang} />
      <SkillsSection lang={lang} categories={categories} />
      <HonorsAwards lang={lang} />
      <AboutSection lang={lang} />
      <ContactSection lang={lang} />
    </>
  );
};
