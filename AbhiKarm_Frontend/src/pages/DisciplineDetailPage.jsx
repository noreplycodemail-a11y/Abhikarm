import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Building2,
  Check,
  Compass,
  Expand,
  Layers,
  X,
} from 'lucide-react';
import { DISCIPLINE_DETAILS } from '../data/disciplinesData';

export default function DisciplineDetailPage({ onOpenContact }) {
  const { slug } = useParams();
  const discipline = DISCIPLINE_DETAILS.find((item) => item.slug === slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  if (!discipline) {
    return <Navigate to="/disciplines" replace />;
  }

  const otherDisciplines = DISCIPLINE_DETAILS.filter((item) => item.slug !== discipline.slug);

  return (
    <main className="bg-[#F7F6F2] pb-20 text-[#0B0F17] md:pb-28">
      {/* Header */}
      <section className="border-b border-[#E2DFD7] pt-14 md:pt-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/disciplines"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#5A606D] uppercase transition-colors hover:text-[#8E6234]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to disciplines
            </Link>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
              {discipline.eyebrow}
            </span>
          </div>

          <div className="grid items-end gap-8 pb-10 lg:grid-cols-[1.35fr_0.65fr] md:pb-14">
            <div>
              <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                {discipline.subtitle}
              </p>
              <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.96] tracking-[-0.045em]">
                {discipline.title}
              </h1>
            </div>
            <p className="text-base leading-relaxed text-[#5A606D] md:text-lg lg:text-right">
              {discipline.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Hero Split Plate */}
      <section className="mx-auto max-w-[1380px] px-5 pt-7 md:px-10 md:pt-10">
        <div className="grid overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white lg:grid-cols-[1.55fr_0.45fr]">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group relative aspect-[16/10] w-full overflow-hidden bg-[#E4E1D9] text-left cursor-pointer lg:h-full lg:min-h-[440px]"
          >
            <img
              src={discipline.heroImage}
              alt={discipline.heroCaption}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B0F17]/80 px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors group-hover:bg-[#B4834E]">
              <Expand className="h-3.5 w-3.5" />
              View Full Plate
            </span>
          </button>

          <div className="grid grid-cols-2 border-t border-[#E2DFD7] lg:grid-cols-1 lg:grid-rows-4 lg:border-t-0 lg:border-l">
            {[
              ['Practice Pillar', discipline.meta.pillar],
              ['Primary Typologies', discipline.meta.typologies],
              ['Design Focus', discipline.meta.focus],
              ['Studio Experience', discipline.meta.experience],
            ].map(([label, value], idx) => (
              <div
                key={label}
                className={`flex flex-col justify-center border-[#E2DFD7] p-5 md:p-7 ${
                  idx < 2 ? 'border-b' : 'lg:border-b'
                } ${idx % 2 === 0 ? 'border-r lg:border-r-0' : ''} ${
                  idx === 3 ? 'lg:border-b-0' : ''
                }`}
              >
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#8E6234] uppercase">
                  {label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug md:text-base">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 font-mono text-[10px] tracking-[0.12em] text-[#5A606D] uppercase">
          {discipline.heroCaption}
        </p>
      </section>

      {/* Metrics Strip */}
      <section className="mt-10 border-y border-[#E2DFD7] bg-white md:mt-14">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#E2DFD7] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x md:px-10">
          {[Compass, Layers, Building2, Award].map((Icon, idx) => {
            const stat = discipline.stats[idx];
            return (
              <div
                key={stat.label}
                className={`flex items-center gap-4 py-6 sm:px-6 lg:py-7 lg:px-7 lg:first:pl-0 lg:last:pr-0 ${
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

      {/* Approach Essay, Scope & Design Principles */}
      <section className="mx-auto max-w-[1380px] px-5 py-14 md:px-10 md:py-20">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Practice Philosophy */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-white p-6 md:p-10 lg:col-span-7">
            <div>
              <div className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                <span className="h-[1px] w-7 bg-[#B4834E]" />
                <span>Practice Philosophy</span>
              </div>
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.12] tracking-[-0.025em] text-[#0B0F17]">
                {discipline.essayTitle}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-[1.82] text-[#424852] md:text-[1.06rem]">
                {discipline.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>

          {/* Scope & Deliverables */}
          <aside className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-white p-6 md:p-10 lg:col-span-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                Scope &amp; Deliverables
              </p>
              <h3 className="mt-2 font-display text-2xl tracking-[-0.02em] md:text-3xl">
                What our studio delivers
              </h3>
              <ul className="mt-6 space-y-3.5 border-t border-[#E2DFD7] pt-5">
                {discipline.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#2E3440] md:text-base"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#8E6234]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* 4 Key Design Principles Full-Width Row */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {discipline.principles.map((principle) => (
            <div
              key={principle.num}
              className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-white p-6"
            >
              <div>
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
                  {principle.num}
                </span>
                <h3 className="mt-2 font-display text-xl font-medium tracking-[-0.015em] text-[#0B0F17]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A606D]">
                  {principle.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Consultation Banner */}
        <div className="mt-8 flex flex-col gap-6 rounded-2xl bg-[#0B0F17] p-7 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#E6C59C] uppercase">
              Commission Consultation
            </p>
            <h3 className="mt-2 font-display text-2xl leading-snug md:text-3xl">
              Planning {/^[aeiou]/i.test(discipline.title) ? 'an' : 'a'}{' '}
              {discipline.title.toLowerCase()} brief?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75 md:text-base">
              Share your plot location, area requirements, or reference drawings with our senior
              architects in Lucknow or Delhi NCR.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex w-fit shrink-0 items-center gap-2 border border-white/35 px-6 py-3.5 font-mono text-xs tracking-[0.12em] uppercase transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] cursor-pointer"
          >
            <span>Schedule a discussion</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Representative Built & Proposed Works */}
      <section className="mx-auto max-w-[1380px] border-t border-[#E2DFD7] px-5 pt-14 md:px-10 md:pt-18">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              Selected Projects
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.6rem)] tracking-[-0.025em]">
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
          className={`grid gap-6 sm:grid-cols-2 ${
            discipline.showcaseProjects.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          }`}
        >
          {discipline.showcaseProjects.map((proj) => (
            <Link
              key={proj.title}
              to={proj.route}
              className="group overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white transition-all hover:-translate-y-1 hover:border-[#B4834E]/60"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E4E1D9]">
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                  {proj.category}
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg leading-snug text-[#0B0F17] transition-colors group-hover:text-[#8E6234]">
                    {proj.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A606D] transition-colors group-hover:text-[#8E6234]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Explore Other Disciplines */}
      <section className="mx-auto mt-16 max-w-[1380px] border-t border-[#E2DFD7] px-5 pt-14 md:px-10">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
          Continue Exploring
        </p>
        <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] md:text-3xl">
          Other Core Disciplines
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherDisciplines.map((item) => (
            <Link
              key={item.id}
              to={`/disciplines/${item.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-[#E2DFD7] bg-white p-5 transition-colors hover:border-[#B4834E]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.14em] text-[#8E6234]">
                    {item.id}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#5A606D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8E6234]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-medium text-[#0B0F17] group-hover:text-[#8E6234]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5A606D]">{item.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Fullscreen Plate Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close plate"
              className="fixed top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={discipline.heroImage}
              alt={discipline.heroCaption}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
