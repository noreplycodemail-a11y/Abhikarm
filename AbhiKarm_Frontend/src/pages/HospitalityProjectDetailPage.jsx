import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Layers,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import {
  HOSPITALITY_PROJECTS,
  HOSPITALITY_PROJECT_BY_SLUG,
} from '../data/hospitalityProjectsData';
import {
  RESIDENTIAL_PROJECTS,
  RESIDENTIAL_PROJECT_BY_SLUG,
} from '../data/residentialProjectsData';
import {
  COMMERCIAL_PROJECTS,
  COMMERCIAL_PROJECT_BY_SLUG,
} from '../data/commercialProjectsData';

const STAT_ICONS = {
  location: MapPin,
  building: Building2,
  layers: Layers,
  sparkles: Sparkles,
};

function getGalleryGridClass(count) {
  if (count % 3 === 0) return 'grid gap-5 md:grid-cols-2 lg:grid-cols-3';
  return 'grid gap-5 md:grid-cols-2';
}

export default function HospitalityProjectDetailPage({ onOpenContact }) {
  const { slug } = useParams();
  const project =
    HOSPITALITY_PROJECT_BY_SLUG[slug] ||
    RESIDENTIAL_PROJECT_BY_SLUG[slug] ||
    COMMERCIAL_PROJECT_BY_SLUG[slug];
  const isResidential = Boolean(RESIDENTIAL_PROJECT_BY_SLUG[slug]);
  const isCommercial = Boolean(COMMERCIAL_PROJECT_BY_SLUG[slug]);

  const [activeGroup, setActiveGroup] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setActiveGroup('All');
    setLightboxIndex(null);
  }, [slug]);

  const groups = useMemo(() => {
    if (!project) return [];
    const unique = [...new Set(project.gallery.map((item) => item.group).filter(Boolean))];
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [project]);

  const visibleGallery = useMemo(() => {
    if (!project) return [];
    if (activeGroup === 'All') return project.gallery;
    return project.gallery.filter((item) => item.group === activeGroup);
  }, [project, activeGroup]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && visibleGallery.length > 1) {
        setLightboxIndex((prev) => (prev + 1) % visibleGallery.length);
      } else if (e.key === 'ArrowLeft' && visibleGallery.length > 1) {
        setLightboxIndex((prev) => (prev - 1 + visibleGallery.length) % visibleGallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleGallery.length]);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const activeLightboxItem =
    lightboxIndex !== null && visibleGallery[lightboxIndex] ? visibleGallery[lightboxIndex] : null;

  const siblingPool = isResidential
    ? RESIDENTIAL_PROJECTS
    : isCommercial
      ? COMMERCIAL_PROJECTS
      : HOSPITALITY_PROJECTS;
  const siblingProjects = siblingPool.filter((item) => item.slug !== project.slug).slice(0, 3);

  const openHeroInLightbox = () => {
    const idx = visibleGallery.findIndex((item) => item.src === project.image);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const spanFirstInTwoCol =
    visibleGallery.length > 1 && visibleGallery.length % 3 !== 0 && visibleGallery.length % 2 !== 0;

  return (
    <main className="bg-[#F7F6F2] pb-20 text-[#0B0F17] md:pb-28">
      {/* Header */}
      <section className="border-b border-[#E2DFD7] pt-28 md:pt-32">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#5A606D] uppercase transition-colors hover:text-[#8E6234]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to projects
            </Link>
            <Link
              to="/#work"
              className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase hover:underline"
            >
              Built &amp; Ongoing Showcase
            </Link>
          </div>

          <div className="grid items-end gap-8 pb-10 lg:grid-cols-[1fr_auto] md:pb-14">
            <div>
              <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                {project.index}
              </p>
              <h1 className="max-w-5xl font-display text-[clamp(2.5rem,5.8vw,5.8rem)] leading-[0.94] tracking-[-0.05em]">
                {project.titleMain}
                <span className="block text-[#8E6234]">{project.titleSub}</span>
              </h1>
            </div>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#D8D6D1] bg-white px-4 py-2 font-mono text-[10px] tracking-[0.12em] text-[#0B0F17] uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hero Split Plate */}
      <section className="mx-auto max-w-[1380px] px-5 pt-7 md:px-10 md:pt-10">
        <div className="grid overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white lg:grid-cols-[1.55fr_0.45fr]">
          <button
            type="button"
            onClick={openHeroInLightbox}
            className="group relative aspect-[16/10] w-full overflow-hidden bg-[#E4E1D9] text-left cursor-pointer lg:h-full lg:min-h-[460px]"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B0F17]/80 px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors group-hover:bg-[#B4834E]">
              <Expand className="h-3.5 w-3.5" />
              View Full Plate
            </span>
          </button>

          <div className="grid grid-cols-2 border-t border-[#E2DFD7] lg:grid-cols-1 lg:grid-rows-4 lg:border-t-0 lg:border-l">
            {[
              ['Typology', project.typology],
              ['Location', project.location],
              ['Scale / Area', project.area],
              ['Status', project.year],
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
      </section>

      {/* Project Brief */}
      <section className="mx-auto max-w-[1380px] px-5 py-14 md:px-10 md:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="rounded-xl border border-[#E2DFD7] bg-white p-6 lg:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              Project Brief
            </p>
            <p className="mt-2 font-display text-xl text-[#0B0F17]">{project.clientLabel}</p>
            <div className="mt-5 space-y-3 border-t border-[#E2DFD7] pt-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#5A606D] uppercase">
                  Category
                </span>
                <span className="font-medium text-[#0B0F17]">{project.category}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#5A606D] uppercase">
                  Location
                </span>
                <span className="text-right font-medium text-[#0B0F17]">{project.location}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#5A606D] uppercase">
                  Status
                </span>
                <span className="font-medium text-[#8E6234]">{project.year}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl leading-[1.12] tracking-[-0.025em] md:text-5xl">
              {project.briefHeading}
            </h2>
            <p className="mt-6 text-base leading-7 text-[#5A606D] md:text-lg">
              {project.briefBody}
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y border-[#E2DFD7] bg-white">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#E2DFD7] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x md:px-10">
          {project.stats.map((stat, idx) => {
            const Icon = STAT_ICONS[stat.icon] || Building2;
            return (
              <div
                key={stat.label}
                className={`flex items-center gap-4 py-6 sm:px-6 lg:py-7 lg:px-7 lg:first:pl-0 lg:last:pr-0 ${
                  idx < 2 ? 'sm:border-b sm:border-[#E2DFD7] lg:border-b-0' : ''
                } ${idx % 2 === 0 ? 'sm:border-r sm:border-[#E2DFD7] lg:border-r-0 sm:pl-0' : 'sm:pr-0'}`}
              >
                <Icon className="h-5 w-5 shrink-0 text-[#8E6234]" />
                <div>
                  <p className="font-display text-xl md:text-2xl">{stat.value}</p>
                  <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#5A606D] uppercase">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Project Gallery */}
      <section className="mx-auto max-w-[1380px] px-5 py-14 md:px-10 md:py-20">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#E2DFD7] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
              Architectural Documentation ({project.gallery.length}{' '}
              {project.gallery.length === 1 ? 'Plate' : 'Plates'})
            </p>
            <h2 className="font-display text-3xl md:text-5xl">{project.galleryHeading}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
              {project.gallerySubheading}
            </p>
          </div>

          {groups.length > 0 && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery plates">
              {groups.map((group) => {
                const active = activeGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveGroup(group);
                      setLightboxIndex(null);
                    }}
                    className={`border px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0B0F17] bg-[#0B0F17] text-white'
                        : 'border-[#D8D6D1] bg-white text-[#5A606D] hover:border-[#0B0F17] hover:text-[#0B0F17]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {project.video && (
          <div className="mb-8 overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white p-3 md:p-4">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                3D Architectural Walkthrough
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#5A606D] uppercase">
                Full Interior &amp; Exterior Tour
              </span>
            </div>
            <video
              src={project.video}
              poster={project.image}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-xl bg-[#0B0F17]"
            />
          </div>
        )}

        {visibleGallery.length === 1 ? (
          <figure className="group grid overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white lg:grid-cols-[1.45fr_0.55fr]">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-[#E4E1D9] text-left cursor-pointer lg:max-h-[560px]"
            >
              <img
                src={visibleGallery[0].src}
                alt={visibleGallery[0].title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              {visibleGallery[0].group && (
                <span className="absolute top-4 left-4 rounded-full bg-[#0B0F17]/80 px-3.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#E6C59C] uppercase backdrop-blur-sm">
                  {visibleGallery[0].group}
                </span>
              )}
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#0B0F17]/80 px-3.5 py-1.5 font-mono text-[9px] tracking-[0.14em] text-white uppercase transition-colors group-hover:bg-[#B4834E]">
                <Expand className="h-3 w-3" />
                Enlarge Plate
              </span>
            </button>
            <figcaption className="flex flex-col justify-between border-t border-[#E2DFD7] p-6 md:p-8 lg:border-t-0 lg:border-l">
              <div>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                  Plate 01
                </span>
                <h3 className="mt-3 font-display text-2xl leading-tight md:text-3xl">
                  {visibleGallery[0].title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#5A606D] md:text-base">
                  {visibleGallery[0].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#D8D6D1] px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-[#0B0F17] uppercase transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] hover:text-white cursor-pointer"
              >
                <Expand className="h-3.5 w-3.5" />
                Inspect Full View
              </button>
            </figcaption>
          </figure>
        ) : (
          <div className={getGalleryGridClass(visibleGallery.length)}>
            {visibleGallery.map((item, idx) => {
              const isSpanFull = spanFirstInTwoCol && idx === 0;
              return (
                <figure
                  key={`${item.title}-${idx}`}
                  className={`group overflow-hidden rounded-xl border border-[#E2DFD7] bg-white ${
                    isSpanFull ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`relative block w-full overflow-hidden bg-[#E4E1D9] text-left cursor-pointer ${
                      isSpanFull ? 'aspect-[16/9] max-h-[520px]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {item.group && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#0B0F17]/80 px-3 py-1 font-mono text-[9px] tracking-[0.14em] text-[#E6C59C] uppercase backdrop-blur-sm">
                        {item.group}
                      </span>
                    )}
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B0F17]/80 px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-white uppercase opacity-90 transition-colors group-hover:bg-[#B4834E]">
                      <Expand className="h-3 w-3" />
                      Zoom
                    </span>
                  </button>
                  <figcaption className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl">{item.title}</h3>
                      <span className="font-mono text-[10px] text-[#8E6234]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#5A606D]">{item.caption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </section>

      {/* Programme / Key Architectural Features */}
      <section className="border-y border-[#E2DFD7] bg-white">
        <div className="mx-auto max-w-[1380px] px-5 py-14 md:px-10 md:py-20">
          <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
            Programme &amp; Craft
          </p>
          <h2 className="font-display text-3xl md:text-5xl">Key architectural features</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#E2DFD7] md:grid-cols-2">
            {project.programme.map((feature, index) => (
              <div key={feature} className="flex gap-4 bg-[#F7F6F2] p-5 md:p-7">
                <span className="font-mono text-[10px] text-[#8E6234]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-sm leading-relaxed md:text-base">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="mx-auto max-w-[1380px] px-5 pt-14 md:px-10 md:pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2DFD7] pb-5">
          <div>
            <p className="mb-2 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
              Continue Exploring
            </p>
            <h2 className="font-display text-2xl md:text-4xl">
              {isResidential
                ? 'More Residential Projects'
                : isCommercial
                  ? 'More Commercial Projects'
                  : 'More Hospitality Projects'}
            </h2>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#0B0F17] uppercase hover:text-[#8E6234]"
          >
            View all work <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siblingProjects.map((item) => (
            <Link
              key={item.slug}
              to={item.detailRoute}
              className="group overflow-hidden rounded-xl border border-[#E2DFD7] bg-white transition-colors hover:border-[#B4834E]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#E4E1D9]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                  {item.location}
                </p>
                <h3 className="mt-1.5 font-display text-xl text-[#0B0F17] transition-colors group-hover:text-[#8E6234]">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom Commission CTA */}
      <section className="mx-auto max-w-[1380px] px-5 pt-14 md:px-10 md:pt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#B4834E] p-7 text-white md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/75">
              {project.ctaEyebrow}
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl md:text-5xl">
              {project.ctaHeading}
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 font-mono text-xs tracking-[0.12em] uppercase text-white transition-colors hover:bg-white hover:text-[#0B0F17]"
            >
              All Projects
            </Link>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B0F17] px-6 py-3.5 font-mono text-xs tracking-[0.12em] uppercase text-white transition-colors hover:bg-white hover:text-[#0B0F17] cursor-pointer"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070A10]/92 p-4 backdrop-blur-sm md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-6xl border border-white/15 bg-[#0B0F17] p-3 md:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-white/90 uppercase">
                    {activeLightboxItem.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#E6C59C]">
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(visibleGallery.length).padStart(2, '0')}
                    {activeLightboxItem.group ? ` · ${activeLightboxItem.group}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {visibleGallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + visibleGallery.length) % visibleGallery.length
                          )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-white transition-colors hover:bg-[#B4834E] cursor-pointer"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleGallery.length)}
                        className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-white transition-colors hover:bg-[#B4834E] cursor-pointer"
                        aria-label="Next image"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-white transition-colors hover:bg-[#B4834E] cursor-pointer"
                    aria-label="Close image preview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex max-h-[74vh] items-center justify-center overflow-auto bg-[#070A10]">
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              {activeLightboxItem.caption && (
                <p className="mt-3 text-center text-xs text-white/75 md:text-sm">
                  {activeLightboxItem.caption}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
