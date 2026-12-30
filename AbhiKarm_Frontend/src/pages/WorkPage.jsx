import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import { RevealBlock } from '../components/ArchitecturalMotion';
import { FEATURED_PROJECTS } from '../data/studioData';
import workHeroImg from '../assets/headers/work-header.webp';

const PROJECT_CATEGORIES = [
  'All',
  'Commercial',
  'Government Projects',
  'Health',
  'Hospitality',
  'Industrial',
  'Institutional',
  'Interior',
  'Landscaping',
  'Residential',
  'Urban Planning',
];

function WorkPage({ onOpenContact, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const projects =
    activeCategory === 'All'
      ? FEATURED_PROJECTS
      : activeCategory === 'Government Projects'
        ? FEATURED_PROJECTS.filter(
            (project) => project.category === 'Government Projects' || project.isGovernment
          )
        : FEATURED_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={workHeroImg}
        imageAlt="CSJM University Community Centre architectural elevation by Abhikarm"
        projectCredit="CSJM University Community Centre · Kanpur"
        breadcrumb="Work"
        eyebrow="Selected Work"
        title="Places made to"
        accentTitle="stand the test of time."
        description="A curated archive of residences, hospitality retreats, commercial hubs, and civic campuses shaped by climate and craft."
      />

      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-14">

        <div
          className="mb-10 border border-[#D4CCC0] border-l-4 border-l-[#B4834E] bg-white p-4 shadow-[0_12px_30px_-20px_rgba(11,15,23,0.18)] md:px-6 md:py-5"
          aria-label="Filter projects by category"
        >
          <div className="mb-3.5 border-b border-[#ECE8DF] pb-2.5">
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#8E6234] uppercase">
              Filter by Discipline &amp; Series
            </span>
          </div>

          <div className="flex flex-wrap gap-2 lg:flex-nowrap lg:items-center lg:justify-between lg:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 whitespace-nowrap border px-2.5 py-2 font-mono text-[10px] font-medium tracking-[0.05em] uppercase transition-all xl:px-3 ${
                    isActive
                      ? 'border-[#B4834E] bg-[#B4834E] text-white shadow-sm'
                      : 'border-[#C5BEB0] bg-[#FAF8F4] text-[#0B0F17] hover:border-[#0B0F17] hover:bg-[#0B0F17] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const cardNumber = String(idx + 1).padStart(2, '0');
            const cardInner = (
              <div className="relative flex w-full flex-col pt-4 pl-4 md:pt-5 md:pl-5">
                {/* Oversized Counting Number in Top-Left Notch */}
                <span className="pointer-events-none absolute top-0 left-0 z-20 font-display text-[2.6rem] font-semibold leading-[0.82] tracking-[-0.04em] tabular-nums text-[#8E6234] md:text-[3.25rem]">
                  {cardNumber}
                </span>

                {/* Notched Outer Architectural Frame */}
                <div className="relative p-2.5 md:p-3">
                  {/* Top hairline starting right of the number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 left-[3.65rem] h-[1.5px] bg-[#0B0F17]/75 md:left-[4.55rem]"
                  />
                  {/* Right hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 bottom-0 w-[1.5px] bg-[#0B0F17]/75"
                  />
                  {/* Bottom hairline */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#0B0F17]/75"
                  />
                  {/* Left hairline starting below the number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[1.75rem] bottom-0 left-0 w-[1.5px] bg-[#0B0F17]/75 md:top-[2.1rem]"
                  />

                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E4E1D9]">
                    <SmartImage
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      positionClass={project.imagePositionClass || 'object-center'}
                    />
                  </div>
                </div>
              </div>
            );

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {project.detailRoute ? (
                  <Link
                    to={project.detailRoute}
                    data-cursor="VIEW"
                    className="group block text-left"
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => onSelectProject(project)}
                    className="group w-full text-left"
                  >
                    {cardInner}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        <RevealBlock className="mt-16 flex flex-col gap-5 border-t border-[#D8D6D1] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
            Every project starts with a conversation about the people, place, and possibilities.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="w-fit bg-[#0B0F17] px-5 py-3 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            Discuss your project
          </button>
        </RevealBlock>
      </section>
    </main>
  );
}

export default WorkPage;
