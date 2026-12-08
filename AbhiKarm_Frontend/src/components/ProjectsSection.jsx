import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin, Building2, X, CheckCircle2, Clock } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projectsData';

export default function ProjectsSection({ onModalToggle }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    onModalToggle?.(Boolean(activeProject));
    if (!activeProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, onModalToggle]);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="bg-[#F7F6F2] py-20 md:py-28 border-t border-[#E2DFD7]">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Selected Works — Since 1998</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-[#0B0F17]">
              Featured Architectural Projects
            </h2>
          </div>

          {/* Interactive Category Filter Tabs (Spring layoutId pill) */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E2DFD7] bg-white/60 p-1.5 backdrop-blur-sm">
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 font-mono text-[11px] tracking-[0.1em] uppercase transition-colors duration-300 cursor-pointer ${
                    isSelected ? 'text-white font-medium' : 'text-[#5A606D] hover:text-[#0B0F17]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#0B0F17]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Architectural Grid */}
        <motion.div
          layout
          onMouseLeave={() => setHoveredId(null)}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isHovered = hoveredId === project.id;
              const isDimmed = hoveredId !== null && !isHovered;
              const isCompleted = project.status.toLowerCase().includes('completed');

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onClick={() => setActiveProject(project)}
                  data-cursor="VIEW"
                  className={`group relative flex flex-col overflow-hidden rounded-xl border border-[#E2DFD7] bg-white/80 p-3 shadow-[0_1px_0_rgba(11,15,23,0.06)] transition-all duration-300 cursor-pointer hover:border-[#B4834E]/60 ${
                    isDimmed ? 'opacity-65' : 'opacity-100'
                  }`}
                >
                  {/* Top Bronze Accent Line on Hover */}
                  <span className="pointer-events-none absolute top-0 right-6 left-6 h-[2px] origin-left scale-x-0 bg-[#B4834E] transition-transform duration-500 group-hover:scale-x-100" />

                  {/* Image Stage */}
                  <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-lg bg-[#141922]">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover contrast-[1.03] saturate-[0.94] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 via-[#0B0F17]/10 to-transparent" />

                    {/* Top Sheet Metadata */}
                    <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                      <span className="rounded-full border border-white/15 bg-[#0B0F17]/82 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#E6C59C]">
                        {project.id} — {project.category}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0F17]/82 px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-white/90">
                        {isCompleted ? (
                          <CheckCircle2 className="h-3 w-3 text-[#E6C59C]" />
                        ) : (
                          <Clock className="h-3 w-3 text-[#E6C59C]" />
                        )}
                        {project.status}
                      </span>
                    </div>

                    {/* Bottom Location Pill */}
                    <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-white/90">
                        <MapPin className="h-3.5 w-3.5 text-[#E6C59C]" />
                        <span>{project.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between px-2 pt-5 pb-2">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.12] tracking-[-0.02em] text-[#0B0F17] transition-colors duration-300 group-hover:text-[#8E6234]">
                          {project.title}
                        </h3>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2DFD7] text-[#5A606D] -rotate-12 transition-all duration-300 group-hover:rotate-0 group-hover:border-[#B4834E] group-hover:bg-[#B4834E] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" />
                        </div>
                      </div>

                      <p className="mt-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#8E6234]">
                        {project.scope}
                      </p>

                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#5A606D]">
                        {project.description}
                      </p>
                    </div>

                    {/* Footer Client Meta */}
                    <div className="mt-5 flex items-center justify-between border-t border-[#E2DFD7] pt-3.5 font-mono text-[10px] tracking-[0.1em] uppercase text-[#5A606D]">
                      <span className="truncate max-w-[72%]">Client: {project.client}</span>
                      <span className="text-[#8E6234] group-hover:underline">View Sheet →</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Architectural Project Sheet Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0B0F17]/80 p-4 backdrop-blur-md md:p-8"
              >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-[#E2DFD7] bg-[#F7F6F2] p-5 shadow-2xl md:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DFD7] bg-white text-[#0B0F17] transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Header Tag */}
              <div className="mb-2 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-[#8E6234]">
                <span className="h-[1px] w-6 bg-[#B4834E]" />
                <span>
                  Project Sheet {activeProject.id} / {activeProject.category}
                </span>
              </div>

              <h3 className="font-display text-3xl text-[#0B0F17] md:text-4xl">
                {activeProject.title}
              </h3>

              {/* Main Image */}
              <div className="mt-5 overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#0B0F17] p-2">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-lg">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Specifications Strip */}
              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#E2DFD7] bg-white p-4 sm:grid-cols-3">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#5A606D]">
                    Location
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#0B0F17]">
                    <MapPin className="h-3.5 w-3.5 text-[#8E6234]" />
                    {activeProject.location}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#5A606D]">
                    Client / Authority
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#0B0F17]">
                    <Building2 className="h-3.5 w-3.5 text-[#8E6234]" />
                    {activeProject.client}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#5A606D]">
                    Project Status
                  </span>
                  <span className="mt-1 inline-block rounded-full bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-xs text-[#8E6234] border border-[#E2DFD7]">
                    {activeProject.status}
                  </span>
                </div>
              </div>

              {/* Architectural Brief */}
              <div className="mt-6">
                <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#8E6234]">
                  Architectural Brief & Scope
                </h4>
                <p className="mt-2 text-base leading-relaxed text-[#0B0F17]/85">
                  {activeProject.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    )}
    </section>
  );
}