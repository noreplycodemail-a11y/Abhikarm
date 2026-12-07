import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/studioData';

const CATEGORIES = ['All', 'Architecture', 'Commercial', 'Residential', 'Interiors'];

export default function ProjectsShowcase({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="border-t border-[#E2DFD7] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Selected Work</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em]">
              Built &amp; ongoing spaces
            </h2>
          </div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#5A606D] hover:text-[#0B0F17] border border-[#E2DFD7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0B0F17]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Col Editorial Grid */}
        <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectProject(project)}
                data-cursor="OPEN"
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#ECEAE4]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-[#0B0F17]/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-white backdrop-blur-sm">
                    {project.category}
                  </div>
                  <div className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B0F17] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-md">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                <div className="pt-5">
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase text-[#8E6234]">
                    <span>{project.index}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[clamp(1.45rem,2.3vw,2rem)] leading-[1.12] tracking-[-0.015em] text-[#0B0F17] transition-colors group-hover:text-[#8E6234]">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-1 text-sm text-[#5A606D]">{project.summary}</p>

                  {/* Hairline architectural spec bar */}
                  <div className="mt-4 grid grid-cols-2 border-t border-[#0B0F17]/80 pt-3">
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.12em] uppercase text-[#5A606D]">
                        Location
                      </span>
                      <span className="text-xs font-medium text-[#0B0F17]">{project.location}</span>
                    </div>
                    <div className="border-l border-[#E2DFD7] pl-4">
                      <span className="block font-mono text-[10px] tracking-[0.12em] uppercase text-[#5A606D]">
                        Built Area
                      </span>
                      <span className="text-xs font-medium tabular-nums text-[#0B0F17]">
                        {project.area}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
