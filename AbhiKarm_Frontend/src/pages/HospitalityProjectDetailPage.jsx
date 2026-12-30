import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Layers,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import { CurtainPlate, RevealBlock } from '../components/ArchitecturalMotion';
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
import {
  KENDRIYA_VIDYALAYA_PROJECTS,
  KENDRIYA_VIDYALAYA_PROJECT_BY_SLUG,
} from '../data/kendriyaVidyalayaData';
import {
  INTERIORS_PROJECTS,
  INTERIORS_PROJECT_BY_SLUG,
} from '../data/interiorsProjectsData';
import {
  HEALTH_PROJECTS,
  HEALTH_PROJECT_BY_SLUG,
} from '../data/healthProjectsData';
import {
  MODEL_TEHSIL_PROJECT,
  GOVERNMENT_SIBLINGS,
} from '../data/governmentProjectsData';
import {
  INDUSTRIAL_PROJECTS,
  INDUSTRIAL_PROJECT_BY_SLUG,
} from '../data/industrialProjectsData';
import {
  LANDSCAPING_PROJECTS,
  LANDSCAPING_PROJECT_BY_SLUG,
} from '../data/landscapingProjectsData';
import {
  URBAN_PLANNING_PROJECTS,
  URBAN_PLANNING_PROJECT_BY_SLUG,
} from '../data/urbanPlanningProjectsData';
import { getProjectCategoryHeader } from '../data/categoryHeaders';

const STAT_ICONS = {
  location: MapPin,
  building: Building2,
  layers: Layers,
  sparkles: Sparkles,
};

const NON_PHOTO_GROUPS = new Set([
  'CAD Drawings',
  'Composite & Brief',
  'Floor Plans',
  'Location',
  'Plans',
  'Elevations',
  'Estimate',
]);

export default function HospitalityProjectDetailPage() {
  const { slug } = useParams();
  const project =
    KENDRIYA_VIDYALAYA_PROJECT_BY_SLUG[slug] ||
    HOSPITALITY_PROJECT_BY_SLUG[slug] ||
    RESIDENTIAL_PROJECT_BY_SLUG[slug] ||
    COMMERCIAL_PROJECT_BY_SLUG[slug] ||
    INTERIORS_PROJECT_BY_SLUG[slug] ||
    HEALTH_PROJECT_BY_SLUG[slug] ||
    INDUSTRIAL_PROJECT_BY_SLUG[slug] ||
    LANDSCAPING_PROJECT_BY_SLUG[slug] ||
    URBAN_PLANNING_PROJECT_BY_SLUG[slug] ||
    (slug === MODEL_TEHSIL_PROJECT.slug ? MODEL_TEHSIL_PROJECT : null);
  const isKendriyaVidyalaya = Boolean(KENDRIYA_VIDYALAYA_PROJECT_BY_SLUG[slug]);
  const isResidential = Boolean(RESIDENTIAL_PROJECT_BY_SLUG[slug]);
  const isCommercial = Boolean(COMMERCIAL_PROJECT_BY_SLUG[slug]);
  const isInteriors = Boolean(INTERIORS_PROJECT_BY_SLUG[slug]);
  const isHealth = Boolean(HEALTH_PROJECT_BY_SLUG[slug]);
  const isIndustrial = Boolean(INDUSTRIAL_PROJECT_BY_SLUG[slug]);
  const isLandscaping = Boolean(LANDSCAPING_PROJECT_BY_SLUG[slug]);
  const isUrbanPlanning = Boolean(URBAN_PLANNING_PROJECT_BY_SLUG[slug]);
  const isGovernment = slug === MODEL_TEHSIL_PROJECT.slug;

  const [activeGroup, setActiveGroup] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setActiveGroup('All');
    setLightboxIndex(null);
  }, [slug]);

  const realisticGallery = useMemo(() => {
    if (!project) return [];
    const filtered = project.gallery.filter((item) => {
      if (NON_PHOTO_GROUPS.has(item.group)) return false;
      if (slug === 'dr-office-ayodhya' && item.group !== '3D View') return false;
      if (slug === 'punther-lake-development' && /site plan/i.test(item.title)) return false;
      return true;
    });
    return filtered.length > 0 ? filtered : project.gallery;
  }, [project, slug]);

  const groups = useMemo(() => {
    const unique = [...new Set(realisticGallery.map((item) => item.group).filter(Boolean))];
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [realisticGallery]);

  const visibleGallery = useMemo(() => {
    if (activeGroup === 'All') return realisticGallery;
    return realisticGallery.filter((item) => item.group === activeGroup);
  }, [realisticGallery, activeGroup]);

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

  const siblingPool = isKendriyaVidyalaya
    ? KENDRIYA_VIDYALAYA_PROJECTS
    : isResidential
      ? RESIDENTIAL_PROJECTS
      : isCommercial
        ? COMMERCIAL_PROJECTS
        : isInteriors
          ? INTERIORS_PROJECTS
          : isHealth
            ? HEALTH_PROJECTS
            : isIndustrial
              ? INDUSTRIAL_PROJECTS
              : isLandscaping
                ? LANDSCAPING_PROJECTS
                : isUrbanPlanning
                  ? URBAN_PLANNING_PROJECTS
                  : isGovernment
                    ? GOVERNMENT_SIBLINGS
                    : HOSPITALITY_PROJECTS;
  const siblingProjects = siblingPool.filter((item) => item.slug !== project.slug).slice(0, 3);

  const openHeroInLightbox = () => {
    const idx = visibleGallery.findIndex((item) => item.src === project.image);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const categoryHeader = getProjectCategoryHeader(project);
  const isOfficersNishatganj = slug === 'officers-residences-nishatganj';
  const heroImage = isOfficersNishatganj ? project.image : categoryHeader.image;
  const heroPositionClass = isOfficersNishatganj ? 'object-center' : categoryHeader.positionClass;

  return (
    <main className="bg-[#F7F6F2] pb-20 text-[#0B0F17] md:pb-16">
      <PageHero
        image={heroImage}
        imagePositionClass={heroPositionClass}
        imageAlt={isOfficersNishatganj ? project.title : `${project.category} architectural banner`}
        projectCredit={`${project.location} · ${project.area}`}
        backTo="/work"
        backLabel="Back to Projects"
        eyebrow={project.index}
        title={project.titleMain}
        accentTitle={project.titleSub}
        actions={
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {project.deliverables.map((item) => (
              <span
                key={item}
                className="border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-sm"
              >
                {item}
              </span>
            ))}
          </div>
        }
      />

      {/* Hero Split Plate */}
      <section className="mx-auto max-w-[1380px] px-5 pt-10 md:px-10 md:pt-12">
        <CurtainPlate>
          <div className="grid overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white lg:grid-cols-[1.55fr_0.45fr]">
          <button
            type="button"
            onClick={openHeroInLightbox}
            className="group relative block w-full overflow-hidden bg-[#E4E1D9] text-left cursor-pointer"
          >
            <img
              src={project.image}
              alt={project.title}
              className={`block max-h-[780px] w-full object-cover ${
                project.imagePositionClass || 'object-center'
              } transition-transform duration-700 group-hover:scale-[1.02]`}
            />
            <span className="absolute right-4 bottom-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#0B0F17]/80 px-3.5 py-1.5 font-mono text-[9px] tracking-[0.14em] text-white uppercase opacity-90 transition-colors group-hover:bg-[#B4834E]">
              <Expand className="h-3 w-3" />
              Inspect Full View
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
        </CurtainPlate>
      </section>

      {/* Compact Project Statement */}
      <section className="mx-auto max-w-[1380px] px-5 py-10 md:px-10 md:py-12">
        <RevealBlock>
          <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
            {project.clientLabel}
          </p>
          <h2 className="mt-2 max-w-4xl font-display text-2xl leading-[1.16] tracking-[-0.025em] md:text-4xl">
            {project.briefHeading}
          </h2>
        </RevealBlock>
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
      <section className="mx-auto max-w-[1380px] px-5 py-12 md:px-10 md:py-16">
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#E2DFD7] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
              Project Gallery ({realisticGallery.length}{' '}
              {realisticGallery.length === 1 ? 'View' : 'Views'})
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              {realisticGallery.length < project.gallery.length &&
              /cad|plan|cost/i.test(project.galleryHeading)
                ? 'Architectural Views'
                : project.galleryHeading}
            </h2>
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
          <CurtainPlate
            delay={0.05}
            className="group relative mx-auto max-w-5xl overflow-hidden bg-[#D8D6D1]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              data-cursor="ZOOM"
              aria-label={`Open full preview: ${visibleGallery[0].title}`}
              className="relative block w-full cursor-pointer text-left focus:outline-none"
            >
              <img
                src={visibleGallery[0].src}
                alt={visibleGallery[0].title}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 z-10 bg-[#070A10]/12 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </button>
          </CurtainPlate>
        ) : (
          <div
            className={
              visibleGallery.length === 2
                ? 'grid grid-cols-1 items-start gap-4 sm:grid-cols-2'
                : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
            }
          >
            {visibleGallery.map((item, idx) => (
              <CurtainPlate
                key={`${item.title}-${idx}`}
                delay={(idx % 3) * 0.05}
                className="group relative aspect-[4/3] overflow-hidden bg-[#D8D6D1]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  data-cursor="ZOOM"
                  aria-label={`Open full preview: ${item.title}`}
                  className="relative block h-full w-full cursor-pointer text-left focus:outline-none"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-[#070A10]/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </button>
              </CurtainPlate>
            ))}
          </div>
        )}
      </section>

      {/* Related Projects */}
      {siblingProjects.length > 0 && (
      <section className="mx-auto max-w-[1380px] px-5 pt-14 md:px-10 md:pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2DFD7] pb-5">
          <div>
            <p className="mb-2 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">
              Continue Exploring
            </p>
            <h2 className="font-display text-2xl md:text-4xl">
              {isKendriyaVidyalaya
                ? 'More Institutional Projects'
                : isResidential
                  ? 'More Residential Projects'
                  : isCommercial
                    ? 'More Commercial Projects'
                    : isInteriors
                      ? 'More Interior Projects'
                      : isHealth
                        ? 'More Health Projects'
                        : isIndustrial
                          ? 'More Industrial Projects'
                          : isLandscaping
                            ? 'More Landscaping Projects'
                            : isUrbanPlanning
                              ? 'More Urban Planning Projects'
                              : isGovernment
                                ? 'More Government Projects'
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
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E4E1D9]">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  positionClass={item.imagePositionClass || 'object-center'}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-[#0B0F17] transition-colors group-hover:text-[#8E6234]">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
      )}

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
              <div className="mb-3 flex items-center justify-end gap-2">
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
              <div className="flex max-h-[78vh] items-center justify-center overflow-auto bg-[#070A10]">
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title || project.title}
                  className="max-h-[76vh] w-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
