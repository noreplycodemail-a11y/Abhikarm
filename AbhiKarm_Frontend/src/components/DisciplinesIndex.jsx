import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../data/studioData';

export default function DisciplinesIndex() {
  const [activeId, setActiveId] = useState(DISCIPLINES[0].id);
  const [hasHovered, setHasHovered] = useState(false);

  const activeItem = DISCIPLINES.find((d) => d.id === activeId) || DISCIPLINES[0];

  return (
    <section id="disciplines" className="border-t border-[#E2DFD7] bg-[#F7F6F2] py-20 md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>What We Do</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-[#0B0F17]">
              Five core disciplines
            </h2>
          </div>
          <p className="font-mono text-xs tracking-[0.08em] uppercase text-[#5A606D]">
            Hover a discipline to explore
          </p>
        </div>

        {/* Clean Split Stage: Left Interactive Index + Right Dedicated Visual Frame */}
        <div
          className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-14"
          onMouseLeave={() => setHasHovered(false)}
        >
          {/* Left: Interactive Discipline List */}
          <ol className="border-t border-[#0B0F17]">
            {DISCIPLINES.map((item, idx) => {
              const isActive = activeId === item.id;
              const isDimmed = hasHovered && !isActive;

              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onMouseEnter={() => {
                    setActiveId(item.id);
                    setHasHovered(true);
                  }}
                  onClick={() => setActiveId(item.id)}
                  data-cursor="VIEW"
                  className={`relative border-b border-[#E2DFD7] py-5 md:py-6 cursor-pointer transition-opacity duration-300 ${
                    isDimmed ? 'opacity-45' : 'opacity-100'
                  }`}
                >
                  {/* Sliding active background pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeDisciplineRow"
                      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                      className="pointer-events-none absolute inset-0 -mx-3 rounded-lg bg-white/80 shadow-[0_1px_0_rgba(11,15,23,0.06)] px-3"
                    />
                  )}

                  {/* Left bronze indicator bar */}
                  {isActive && (
                    <motion.span
                      layoutId="activeDisciplineBar"
                      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                      className="pointer-events-none absolute top-3 bottom-3 -left-3 w-[3px] rounded-full bg-[#B4834E]"
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4 md:gap-7 min-w-0">
                      <span
                        className={`font-mono text-xs tracking-[0.14em] transition-colors ${
                          isActive ? 'text-[#8E6234] font-medium' : 'text-[#5A606D]'
                        }`}
                      >
                        {item.id}
                      </span>

                      <motion.div
                        animate={{ x: isActive ? 10 : 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                        className="min-w-0"
                      >
                        <h3
                          className={`font-display text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.04] tracking-[-0.025em] transition-colors duration-300 ${
                            isActive ? 'text-[#8E6234]' : 'text-[#0B0F17]'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-[11px] tracking-[0.1em] uppercase text-[#5A606D]">
                          {item.scope}
                        </p>
                      </motion.div>
                    </div>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#B4834E] bg-[#B4834E] text-white rotate-0'
                          : 'border-[#E2DFD7] text-[#5A606D] -rotate-12'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Mobile / Tablet Inline Accordion Image */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 overflow-hidden lg:hidden"
                      >
                        <div className="mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#E8E5DC]">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ol>

          {/* Right: Dedicated Sticky Architectural Visual Stage (Zero Text Overlap) */}
          <div className="hidden lg:block sticky top-28">
            <div className="relative overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#0B0F17] p-2.5 shadow-xl">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg bg-[#141922]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1.0 }}
                    exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full"
                  >
                    <img
                      src={activeItem.image}
                      alt={activeItem.title}
                      className="h-full w-full object-cover contrast-[1.04] saturate-[0.92]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/85 via-[#0B0F17]/15 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Top Architectural Sheet Tag */}
                <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                  <span className="rounded-full bg-[#0B0F17]/65 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[#E6C59C] backdrop-blur-md border border-white/15">
                    {activeItem.id} / 05
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/75">
                    Abhikarm Studio
                  </span>
                </div>

                {/* Bottom Glassmorphic Info Overlay */}
                <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-10 rounded-lg border border-white/15 bg-[#0B0F17]/65 p-4 backdrop-blur-md">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28 }}
                    >
                      <div className="font-display text-2xl leading-tight text-white">
                        {activeItem.title}
                      </div>
                      <div className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#E6C59C]">
                        {activeItem.scope}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
