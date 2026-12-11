import { useRef, type JSX } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExperienceCard } from './ExperienceCard';

interface ExperienceSectionProps {
  lang: 'NO' | 'EN';
}

export const ExperienceSection = ({
  lang,
}: ExperienceSectionProps): JSX.Element => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(
    scrollYProgress,
    [0.05, 0.95],
    ['0%', '100%'],
  );

  const experiences = [
    {
      period: '02 Feb 2026 - 30 Apr 2026',
      role:
        lang === 'NO'
          ? 'Frontend-utvikler Intern'
          : 'Front-End Developer Intern',
      company: 'Publicis Norway',
      link: 'https://www.publicis.no/',
      badge: lang === 'NO' ? 'Praksis' : 'Internship',
      tasks:
        lang === 'NO'
          ? [
              'Utviklet og vedlikeholdt 10+ gjenbrukbare komponenter i React og TypeScript for en intern webapplikasjon, noe som bidro til bedre konsistens og rundt 25 % raskere utvikling på tvers av kodebasen.',
              'Bygget responsive og universelt utformede brukergrensesnitt og sider ved bruk av Tailwind CSS og Mantine UI i tråd med WCAG-prinsipper.',
              'Feilsøkte, videreutviklet og optimaliserte eksisterende funksjonalitet og over 20+ oppgaver/feilrettinger for å forbedre ytelse, lastetid og brukeropplevelse.',
              'Samarbeidet tett med frontend- og backend-utviklere i et smidig (Agile) utviklingsteam, og deltok aktivt i ukentlige/to-ukentlige sprinter, daglige stand-ups og kodegjennomganger.',
              'Benyttet Git og Azure DevOps til versjonskontroll, oppgavehåndtering og CI/CD-arbeidsflyter, og bidro til pull requests og automatiserte bygge- og distribusjonsprosesser.',
              'Skrev ren, vedlikeholdbar og gjenbrukbar kode i tråd med beste praksis for frontend-utvikling og teamets standarder for type-sikkerhet.',
            ]
          : [
              'Developed and maintained 10+ reusable components in React and TypeScript for an internal web application, contributing to greater consistency and approximately 25% faster development across the codebase.',
              'Built responsive and accessible user interfaces and views using Tailwind CSS and Mantine UI in line with accessibility principles.',
              'Debugged, enhanced, and optimized existing functionality across 20+ tasks and bug fixes to improve performance, load times, and user experience.',
              'Collaborated closely with frontend and backend developers in an Agile development team, actively participating in sprints, daily stand-ups, and code reviews.',
              'Used Git and Azure DevOps for version control, task management, and CI/CD workflows, contributing to pull requests and automated build and deployment pipelines.',
              'Wrote clean, maintainable, and reusable code aligned with frontend best practices and team type-safety standards.',
            ],
      images: [],
    },
    {
      period: '2024 - 2026',
      role:
        lang === 'NO'
          ? 'Frontend-utviklerstudent'
          : 'Front-End Developer Student',
      company: 'Noroff School of Technology and Digital Media',
      link: '',
      badge:
        lang === 'NO' ? 'Utdanning / Utvikling' : 'Education / Development',
      tasks:
        lang === 'NO'
          ? [
              'Bygget moderne, responsive webapplikasjoner ved bruk av React og komponentbasert arkitektur',
              'Utviklet skalerbare frontend-applikasjoner med TypeScript for typesikkerhet og vedlikeholdbarhet',
              'Lagde gjenbrukbare UI-komponenter og strukturerte applikasjonslogikk ved hjelp av moderne React-mønstre',
              'Jobbet med Next.js for ruting, rendringsstrategier og ytelsesoptimalisering',
              'Integrerte API-er og håndterte asynkron dataflyt i React-applikasjoner',
              'Implementerte global tilstandsstyring og applikasjonslogikk i prosjekter basert på React',
              'Jobbet med testverktøy som Vitest, Playwright og Cypress for å sikre applikasjonens pålitelighet',
              'Samarbeidet i teammiljøer ved bruk av Git- og GitHub-arbeidsflyter i tråd med smidige prinsipper',
              'Fokusert på å skrive ren, vedlikeholdbar og skalerbar frontend-kode ved bruk av beste praksis',
            ]
          : [
              'Built modern, responsive web applications using React and component-based architecture',
              'Developed scalable front-end applications using TypeScript for type safety and maintainability',
              'Created reusable UI components and structured application logic using modern React patterns',
              'Worked with Next.js for routing, rendering strategies, and performance optimization',
              'Integrated APIs and handled asynchronous data flow in React applications',
              'Implemented global state management and application logic in React-based projects',
              'Worked with testing tools such as Vitest, Playwright, and Cypress to ensure application reliability',
              'Collaborated in team environments using Git and GitHub workflows following agile practices',
              'Focused on writing clean, maintainable, and scalable frontend code using best practices',
            ],
      images: [
        '/projects/rainydays.jpg',
        '/projects/auction-house.png',
        '/projects/holidaze.png',
        '/projects/online-shopping.png',
      ],
    },
    {
      period: 'January 2022 - August 2023',
      role:
        lang === 'NO' ? 'Senior grafisk designer' : 'Senior Graphic Designer',
      company: 'Halo Flights UK',
      link: 'https://www.haloflights.co.uk',
      badge: lang === 'NO' ? 'Design' : 'Design',
      tasks:
        lang === 'NO'
          ? [
              'Kampanjer og sosiale medier: Konseptualiserte og produserte bannere og bevisstgjøringskampanjer (video) for sosiale medier, noe som bidro til rundt 20 % økt engasjement og 15 % høyere klikkrate (CTR).',
              'Nyhetsbrev og e-postmarkedsføring: Designet visuelt engasjerende nyhetsbrev som fremhevet aktuelle programmer, og bidro til en gjennomsnittlig åpningsrate på 24 % og stabil leseraktivitet.',
              'Prosjekt- og budsjettstyring: Ledet 25+ parallelle designprosjekter for digitale og trykte medier fra brief til ferdig leveranse, med 95 % leveringspresisjon innenfor fastsatte designspesifikasjoner og budsjettrammer.',
              'Merkevarekonsistens og visuelt håndverk: Sikret en helhetlig visuell identitet på tvers av 4+ markedsføringskanaler gjennom strategisk bruk av typografi, fargepaletter, layout og bildebehandling.',
              'Faglig ledelse og kvalitetssikring: Kvalitetssikret og ga tilbakemelding på designutkast fra juniordesigner, noe som hevet det kreative nivået og reduserte korrekturrunder med 20 %.',
            ]
          : [
              'Campaigns and social media: Conceptualized and produced banners and awareness campaigns (video) for social media, contributing to approximately 20% increased engagement and a 15% higher click-through rate (CTR).',
              'Newsletters and email marketing: Designed visually engaging newsletters highlighting current programs, contributing to an average open rate of 24% and steady reader activity.',
              'Project and budget management: Led 25+ concurrent design projects for digital and print media from brief to final delivery, achieving 95% delivery precision within established design specifications and budget frameworks.',
              'Brand consistency and visual craft: Ensured a cohesive visual identity across 4+ marketing channels through strategic use of typography, color palettes, layout, and image editing.',
              'Leadership and quality assurance: Reviewed and provided feedback on design drafts from a junior designer, elevating creative standards and reducing revision rounds by 20%.',
            ],
      images: [
        '/graphic-design/2130330.jpg',
        '/graphic-design/2117377.jpg',
        '/graphic-design/2004986.jpg',
        '/graphic-design/1846732.png',
      ],
    },
    {
      period: '2019 - 2021',
      role: lang === 'NO' ? 'Grafisk designer' : 'Graphic Designer',
      company: 'DVSP Multi Service and Trading',
      link: '',
      badge: lang === 'NO' ? 'Design' : 'Design',
      tasks:
        lang === 'NO'
          ? [
              'Visuell identitet og trykksaker: Designet logoer, brosjyrer og markedsmateriell for digitale og trykte flater på tvers av 20+ prosjekter, med konsekvent bruk av farger, typografi og merkevareretningslinjer.',
              'Sosiale medier og videoproduksjon: Utviklet bannere, grafikk og bevisstgjøringsvideoer tilpasset flere sosiale medieplattformer, noe som bidro til rundt 18 % økt engasjement på kampanjeinnlegg.',
              'Bildebehandling og digital produksjon: Utførte avansert bildebehandling, retusjering og vektorgrafikk i Adobe Photoshop og Illustrator for 100+ visuelle leveranser til print og web.',
              'Nyhetsbrev og kampanjeinnhold: Produserte engasjerende nyhetsbrev og informasjonsmateriell for aktuelle programmer, som støttet en gjennomsnittlig åpningsrate på 22 %.',
              'Kundesamarbeid og prosjektgjennomføring: Samarbeidet direkte med kunder for å omsette ideer til ferdige konsepter og håndterte flere parallelle prosjekter innenfor fastsatte budsjetter, med 92 % levering til avtalt tid.',
            ]
          : [
              'Visual identity and print materials: Designed logos, brochures, and marketing collateral for digital and print surfaces across 20+ projects, with consistent use of colors, typography, and brand guidelines.',
              'Social media and video production: Developed banners, graphics, and awareness videos tailored for multiple social media platforms, contributing to approximately 18% increased engagement on campaign posts.',
              'Image editing and digital production: Performed advanced image editing, retouching, and vector graphics in Adobe Photoshop and Illustrator for 100+ visual deliverables for print and web.',
              'Newsletters and campaign content: Produced engaging newsletters and informational materials for current programs, supporting an average open rate of 22%.',
              'Client collaboration and project execution: Collaborated directly with clients to translate ideas into finished concepts and managed multiple concurrent projects within established budgets, achieving 92% on-time delivery.',
            ],
      images: [
        '/graphic-design/1730945.png',
        '/graphic-design/1731118.png',
        '/graphic-design/2004557.jpg',
        '/graphic-design/2004562.jpg',
      ],
    },
    {
      period: '2017 - 2019',
      role: lang === 'NO' ? 'Grafisk designer' : 'Graphic Designer',
      company: 'Malaysian Excellence Media Sdn. Bhd',
      link: '',
      badge: lang === 'NO' ? 'Design' : 'Design',
      tasks:
        lang === 'NO'
          ? [
              'Skapte engasjerende og visuelt overbevisende grafikk for digitale og trykte plattformer, inkludert sosiale medier, nettsider, brosjyrer og presentasjoner',
              'Oversatt konsepter og ideer til nyskapende design som formidler budskapet effektivt',
              'Opprettholdt merkevarekonsistens på tvers av alt visuelt materiale og sikret overholdelse av retningslinjer',
            ]
          : [
              'Create engaging and visually compelling graphics for digital and print platforms, including social media, websites, brochures, presentations, and marketing campaigns',
              'Translate concepts and ideas into innovative designs that effectively convey the intended message',
              'Maintain brand consistency across all visual materials and ensure adherence to brand guidelines',
            ],
      images: ['/graphic-design/steve.jpg', '/graphic-design/1873221.jpg'],
    },
    {
      period: '2014 - 2017',
      role: lang === 'NO' ? 'Grafisk designer' : 'Graphic Designer',
      company: 'Malaysian Hub Sdn. Bhd',
      link: '',
      badge: lang === 'NO' ? 'Design' : 'Design',
      tasks:
        lang === 'NO'
          ? [
              'Designet kreative og visuelt tiltalende grafiske elementer for både digitale medier og trykksaker, inkludert sosiale innlegg, nettsidegrafikk og brosjyrer',
              'Omdannet ideer og konsepter til effektive design som kommuniserte budskap klart til målgrupper',
              'Sikret at alt design fulgte retningslinjer for merkevaren og opprettholdt en konsistent, profesjonell visuell identitet',
            ]
          : [
              'Designed creative and visually appealing graphics for both digital and print media, including social posts, website visuals, brochures, presentations, and marketing materials',
              'Turned ideas and concepts into effective designs that communicated messages clearly to target audiences',
              'Ensured all designs adhered to brand guidelines, maintaining a consistent and professional visual identity across platforms',
            ],
      images: [],
    },
  ];

  return (
    <div
      id='experience'
      ref={containerRef}
      className='relative w-full font-mono overflow-hidden'
    >
      <div
        className='w-full bg-[#F4F5F7]'
        style={{
          clipPath: 'polygon(0 100%, 100% 0, 100% 100%, 0 100%)',
        }}
      />

      <section className='bg-[#F4F5F7] pt-20  px-6 text-[#0C121E]'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex items-center gap-4 w-full max-w-md mb-14'>
            <h2 className='text-[#0C121E] text-2xl md:text-4xl font-black tracking-tight'>
              <span className='text-[rgb(237,242,81)] bg-[#0C121E] px-2 py-0.5 mr-1'>
                #
              </span>
              {lang === 'NO' ? 'erfaring' : 'experience'}
            </h2>
            <div className='h-[2px] bg-[#0C121E] flex-grow'></div>
          </div>

          <div className='relative ml-3 md:ml-6 pl-6 md:pl-10 space-y-6'>
            <div className='absolute left-0 md:left-0 top-3 bottom-3 w-[2px] bg-[#0C121E]/20'></div>

            <motion.div
              style={{ height: lineHeight }}
              className='absolute left-0 md:left-0 top-3 w-[2px] bg-[#0C121E]'
            ></motion.div>

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <ExperienceCard
                  period={exp.period}
                  role={exp.role}
                  company={exp.company}
                  link={exp.link}
                  badge={exp.badge}
                  tasks={exp.tasks}
                  lang={lang}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div
        className='w-full h-16 md:h-24 bg-[#F4F5F7]'
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 25%, 0 100%)',
        }}
      />
    </div>
  );
};
