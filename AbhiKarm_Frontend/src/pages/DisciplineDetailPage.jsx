import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Building2,
  Compass,
  Layers,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import { RevealBlock } from '../components/ArchitecturalMotion';
import { DISCIPLINE_DETAILS } from '../data/disciplinesData';
import { FEATURED_PROJECTS } from '../data/studioData';
import { DISCIPLINE_HEADER_BANNERS } from '../data/categoryHeaders';

const DISCIPLINE_PROJECT_FILTERS = {
  architecture: {
    eyebrow: 'Architecture Typologies',
    heading: 'Explore Projects by Sector',
    ariaLabel: 'Filter Architecture projects by sector',
    defaultFilter: 'Commercial',
    filters: [
      { label: 'Commercial', match: (p) => p.category === 'Commercial' },
      {
        label: 'Government Projects',
        match: (p) => p.category === 'Government Projects' || p.isGovernment,
      },
      { label: 'Health', match: (p) => p.category === 'Health' },
      { label: 'Hospitality', match: (p) => p.category === 'Hospitality' },
      { label: 'Industrial', match: (p) => p.category === 'Industrial' },
      { label: 'Institutional', match: (p) => p.category === 'Institutional' },
    ],
  },
  interior: {
    eyebrow: 'Interior Typologies',
    heading: 'Explore Interior Projects',
    ariaLabel: 'Filter Interior projects by type',
    defaultFilter: 'All',
    filters: [
      { label: 'All', match: (p) => p.category === 'Interior' },
      {
        label: 'Residential',
        match: (p) =>
          p.category === 'Interior' &&
          (p.index.includes('RESIDENTIAL') ||
            p.index.includes('APARTMENT') ||
            p.index.includes('TERRACE')),
      },
      {
        label: 'Workplace',
        match: (p) => p.category === 'Interior' && p.index.includes('WORKPLACE'),
      },
      {
        label: 'Banquet & Hospitality',
        match: (p) => p.category === 'Interior' && p.index.includes('BANQUET'),
      },
    ],
  },
  'urban-planning': {
    eyebrow: 'Urban Planning Typologies',
    heading: 'Explore Master Plan Projects',
    ariaLabel: 'Filter Urban Planning projects by type',
    defaultFilter: 'All',
    filters: [
      { label: 'All', match: (p) => p.category === 'Urban Planning' },
      {
        label: 'Waterfront & Riverfront',
        match: (p) =>
          p.category === 'Urban Planning' &&
          (p.index.includes('WATERFRONT') || p.index.includes('RIVERFRONT')),
      },
      {
        label: 'Heritage Precinct',
        match: (p) => p.category === 'Urban Planning' && p.index.includes('HERITAGE'),
      },
      {
        label: 'Industrial Township',
        match: (p) => p.category === 'Urban Planning' && p.index.includes('TOWNSHIP'),
      },
      {
        label: 'Urban Rehabilitation',
        match: (p) => p.category === 'Urban Planning' && p.index.includes('REHABILITATION'),
      },
    ],
  },
  landscaping: {
    eyebrow: 'Landscape Typologies',
    heading: 'Explore Landscape Projects',
    ariaLabel: 'Filter Landscaping projects by type',
    defaultFilter: 'All',
    filters: [
      { label: 'All', match: (p) => p.category === 'Landscaping' },
      {
        label: 'Public & Heritage Parks',
        match: (p) =>
          p.category === 'Landscaping' &&
          (p.index.includes('PUBLIC LANDSCAPE') || p.index.includes('HERITAGE PARK')),
      },
      {
        label: 'Memorial & Statue Plaza',
        match: (p) => p.category === 'Landscaping' && p.index.includes('STATUE'),
      },
      {
        label: 'Boundary & Mural Wall',
        match: (p) => p.category === 'Landscaping' && p.index.includes('BOUNDARY'),
      },
    ],
  },
};

export default function DisciplineDetailPage({ onOpenContact }) {
  const { slug } = useParams();
  const discipline = DISCIPLINE_DETAILS.find((item) => item.slug === slug);
  const filterConfig = DISCIPLINE_PROJECT_FILTERS[slug] || null;
  const [activeFilter, setActiveFilter] = useState(
    () => DISCIPLINE_PROJECT_FILTERS[slug]?.defaultFilter || 'All'
  );

  useEffect(() => {
    setActiveFilter(DISCIPLINE_PROJECT_FILTERS[slug]?.defaultFilter || 'All');
  }, [slug]);

  if (!discipline) {
    return <Navigate to="/disciplines" replace />;
  }

  const otherDisciplines = DISCIPLINE_DETAILS.filter((item) => item.slug !== discipline.slug);
  const headerBanner = DISCIPLINE_HEADER_BANNERS[discipline.slug];
  const bannerImage =
    headerBanner?.image || discipline.showcaseProjects?.[1]?.image || discipline.heroImage;
  const bannerPositionClass = headerBanner?.positionClass || 'object-center';
  const bannerCaption = `${discipline.title} architectural showcase`;

  const currentFilterEntry = filterConfig
    ? filterConfig.filters.find((entry) => entry.label === activeFilter) || filterConfig.filters[0]
    : null;
  const filteredProjects = currentFilterEntry
    ? FEATURED_PROJECTS.filter(currentFilterEntry.match)
    : [];

  return (
    <main className="bg-[#F7F6F2] pb-20 text-[#0B0F17] md:pb-28">
      <PageHero
        image={bannerImage}
        imagePositionClass={bannerPositionClass}
        imageAlt={bannerCaption}
        projectCredit={bannerCaption}
        backTo="/disciplines"
        backLabel="Back to Disciplines"
        eyebrow={discipline.eyebrow}
        title={discipline.title}
        description={discipline.summary}
      />

      {/* Compact Metrics Strip */}
      <section className="border-b border-[#E2DFD7] bg-white">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#E2DFD7] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x md:px-10">
          {[Compass, Layers, Building2, Award].map((Icon, idx) => {
            const stat = discipline.stats[idx];
            return (
              <div
                key={stat.label}
                className={`flex items-center gap-4 py-5 sm:px-6 lg:py-6 lg:px-7 lg:first:pl-0 lg:last:pr-0 ${
                  idx < 2 ? 'sm:border-b sm:border-[#E2DFD7] lg:border-b-0' : ''
                } ${idx % 2 === 0 ? 'sm:border-r sm:border-[#E2DFD7] lg:border-r-0 sm:pl-0' : 'sm:pr-0'}`}
              >
                <Icon className="h-5 w-5 shrink-0 text-[#8E6234]" />
                <div>
                  <p className="font-display text-lg md:text-xl">{stat.value}</p>
                  <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#5A606D] uppercase">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Discipline Project Typologies & Filter Showcase */}
      {filterConfig && (
        <section className="mx-auto max-w-[1380px] border-b border-[#E2DFD7] px-5 py-12 md:px-10 md:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                {filterConfig.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.6rem)] tracking-[-0.025em]">
                {filterConfig.heading}
              </h2>
            </div>
            <span className="font-mono text-xs tracking-[0.12em] text-[#5A606D] uppercase">
              {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'Project' : 'Projects'}
              {activeFilter === 'All' ? '' : ` in ${activeFilter}`}
            </span>
          </div>

          <div
            className="mb-10 border border-[#D4CCC0] border-l-4 border-l-[#B4834E] bg-white p-4 shadow-[0_12px_30px_-20px_rgba(11,15,23,0.18)] md:px-6 md:py-5"
            aria-label={filterConfig.ariaLabel}
          >
            <div className="flex flex-wrap gap-2.5 lg:items-center">
              {filterConfig.filters.map(({ label }) => {
                const isActive = activeFilter === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveFilter(label)}
                    aria-pressed={isActive}
                    className={`shrink-0 cursor-pointer whitespace-nowrap border px-4 py-2.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase transition-all ${
                      isActive
                        ? 'border-[#B4834E] bg-[#B4834E] text-white shadow-sm'
                        : 'border-[#C5BEB0] bg-[#FAF8F4] text-[#0B0F17] hover:border-[#0B0F17] hover:bg-[#0B0F17] hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={`${slug}-${activeFilter}-${project.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={project.detailRoute || '/work'}
                  data-cursor="VIEW"
                  className="group block text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E4E1D9]">
                    <SmartImage
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      positionClass={project.imagePositionClass || 'object-center'}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <h3 className="truncate font-display text-xl tracking-[-0.02em] transition-colors group-hover:text-[#8E6234]">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E6234] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Visual Highlights Strip */}
      <section className="mx-auto max-w-[1380px] px-5 pt-12 md:px-10 md:pt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              Visual Highlights
            </p>
            <h2 className="mt-1.5 font-display text-[clamp(1.5rem,2.6vw,2.2rem)] tracking-[-0.025em]">
              {discipline.title} in practice
            </h2>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#5A606D] uppercase transition-colors hover:text-[#8E6234]"
          >
            <span>Explore Full Archive</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          className={`grid gap-4 sm:grid-cols-2 ${
            discipline.showcaseProjects.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          }`}
        >
          {discipline.showcaseProjects.map((proj) => (
            <Link
              key={proj.title}
              to={proj.route}
              data-cursor="VIEW"
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#E4E1D9]"
            >
              <img
                src={proj.image}
                alt={proj.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A10]/85 via-[#070A10]/20 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 text-white">
                <h3 className="truncate font-display text-base leading-snug md:text-lg">
                  {proj.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6C59C]" />
              </div>
            </Link>
          ))}
        </div>

        {/* Minimal Consultation CTA */}
        <RevealBlock className="mt-10 flex flex-col gap-5 rounded-2xl bg-[#0B0F17] p-6 text-white md:flex-row md:items-center md:justify-between md:px-9 md:py-7">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#E6C59C] uppercase">
              Commission Consultation
            </p>
            <h3 className="mt-1.5 font-display text-2xl leading-snug md:text-3xl">
              Planning {/^[aeiou]/i.test(discipline.title) ? 'an' : 'a'}{' '}
              {discipline.title.toLowerCase()} project?
            </h3>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 border border-white/35 px-6 py-3.5 font-mono text-xs tracking-[0.12em] uppercase transition-colors hover:border-[#B4834E] hover:bg-[#B4834E]"
          >
            <span>Schedule a discussion</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </RevealBlock>
      </section>

      {/* Explore Other Disciplines — Visual Cards */}
      <section className="mx-auto mt-12 max-w-[1380px] border-t border-[#E2DFD7] px-5 pt-12 md:px-10">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
          Continue Exploring
        </p>
        <h2 className="mt-1.5 font-display text-2xl tracking-[-0.02em] md:text-3xl">
          Other Core Disciplines
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {otherDisciplines.map((item) => (
            <Link
              key={item.id}
              to={`/disciplines/${item.slug}`}
              className="group relative aspect-[16/10] overflow-hidden rounded-xl bg-[#E4E1D9]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A10]/85 via-[#070A10]/20 to-transparent" />
              <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between gap-2 text-white">
                <h3 className="truncate font-display text-xl font-medium md:text-2xl">
                  {item.title}
                </h3>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6C59C]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}
