import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/studioData';

export default function ProjectsShowcase({ onSelectProject }) {
  return (
    <section id="work" className="border-t border-[#E2DFD7] bg-white pt-16 pb-0 md:pt-20">
      {/* Compact Header */}
      <div className="mx-auto mb-10 max-w-[1380px] px-5 md:mb-12 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Selected Work &amp; Services</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-[#0B0F17]">
              Built   &amp; ongoing Porjects 
            </h2>
          </div>

          <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#5A606D]">
            12 Practice Sectors
          </p>
        </div>
      </div>

      {/* Zero-Gap 4x3 Architectural Mosaic (4 per row × 3 rows = 12 items) */}
      <div className="grid w-full grid-cols-1 gap-0 bg-[#0B0F17] sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED_PROJECTS.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onSelectProject(item)}
            data-cursor="OPEN"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: (idx % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group relative h-[280px] w-full overflow-hidden border-r border-b border-white/10 bg-[#0B0F17] text-left cursor-pointer sm:h-[300px] lg:h-[320px]"
          >
            {/* Architectural Photo */}
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Hover Dark Scrim (always softly visible on mobile, reveal-on-hover on desktop) */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/90 via-[#070A10]/35 to-[#070A10]/15 transition-opacity duration-400 lg:opacity-0 lg:group-hover:opacity-100" />

            {/* Card Content Overlay (Clean Top Index + Bottom Project Name on Hover) */}
            <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7">
              {/* Top Row: Index + Action Arrow */}
              <div className="flex items-center justify-between transition-all duration-300 lg:opacity-0 lg:-translate-y-1 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#F7CE86]">
                  {String(idx + 1).padStart(2, '0')} / {item.verticalTag}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#0B0F17]/50 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-[#B4834E] group-hover:bg-[#B4834E]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Bottom Row: Project Name + Location */}
              <div className="transition-all duration-300 lg:opacity-0 lg:translate-y-3 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.01em] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.75)] md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-white/75">
                  {item.location}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
