import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import disciplinesBg from '../assets/media/disciplines-bg.jpg';
import { DISCIPLINE_DETAILS } from '../data/disciplinesData';

export default function DisciplinesIndex({
  showHeader = true,
  cardMinHeightClass = 'min-h-[190px] md:min-h-[220px]',
  sectionPaddingClass = 'py-20 md:py-28',
}) {
  return (
    <section
      id="disciplines"
      className={`relative overflow-hidden border-t border-[#E2DFD7] bg-[#F7F6F2] ${sectionPaddingClass}`}
    >
      {/* Generated Architectural Background Image + Soft Atmospheric Veil */}
      <img
        src={disciplinesBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7F6F2]/75 via-[#F7F6F2]/35 to-[#F7F6F2]/70"
      />

      {/* Subtle Architectural Drafting Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(11,15,23,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,15,23,0.06) 1px, transparent 1px)',
          backgroundSize: '220px 180px',
          backgroundPosition: 'center top',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Section Header */}
        {showHeader && (
          <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
                <span className="h-[1px] w-7 bg-[#B4834E]" />
                <span>Our Expertise</span>
              </div>
             <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-[#0B0F17]">
  Five disciplines,{" "}
  <span className="font-serif italic text-[#B49A7A]">
    one shared vision.
  </span>
</h2>
            </div>
          </div>
        )}

        {/* 3 in Row 1 + 2 Centered in Row 2 — Notched Architectural Cards */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {DISCIPLINE_DETAILS.map((card, idx) => {
            let placement = 'lg:col-span-2';
            if (idx === 3) placement = 'lg:col-span-2 lg:col-start-2';
            if (idx === 4) {
              placement =
                'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-1rem)] lg:col-span-2 lg:col-start-4 lg:mx-0 lg:w-full';
            }

            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex h-full w-full flex-col ${placement}`}
              >
                <Link
                  to={`/disciplines/${card.slug}`}
                  className="relative flex h-full w-full flex-col pt-4 pl-4 md:pt-5 md:pl-5 cursor-pointer"
                >
                  {/* Oversized Counting Number in Top-Left Notch */}
                  <span className="pointer-events-none absolute top-0 left-0 z-20 font-display text-[2.75rem] font-semibold leading-[0.82] tracking-[-0.04em] tabular-nums text-[#8E6234] transition-colors duration-300 group-hover:text-[#B4834E] md:text-[3.5rem]">
                    {card.id}
                  </span>

                  {/* Notched Outer Architectural Frame */}
                  <div className="relative flex h-full flex-col p-3 md:p-3.5">
                    {/* Top hairline starting right of the number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 left-[3.85rem] h-[1.5px] bg-[#0B0F17]/75 transition-colors duration-300 group-hover:bg-[#B4834E] md:left-[4.9rem]"
                    />
                    {/* Right hairline */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 bottom-0 w-[1.5px] bg-[#0B0F17]/75 transition-colors duration-300 group-hover:bg-[#B4834E]"
                    />
                    {/* Bottom hairline */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#0B0F17]/75 transition-colors duration-300 group-hover:bg-[#B4834E]"
                    />
                    {/* Left hairline starting below the number */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[1.85rem] bottom-0 left-0 w-[1.5px] bg-[#0B0F17]/75 transition-colors duration-300 group-hover:bg-[#B4834E] md:top-[2.25rem]"
                    />

                    <div className="pointer-events-none absolute inset-3 overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/50 via-[#0B0F17]/30 to-[#0B0F17]/15 transition-all duration-300 group-hover:from-[#0B0F17]/74 group-hover:via-[#0B0F17]/50 group-hover:to-[#0B0F17]/24" />
                    </div>

                    {/* Minimal Bold Typography Interior */}
                    <div
                      className={`relative z-10 flex h-full flex-col justify-between bg-transparent px-7 pt-10 pb-8 transition-all duration-300 group-hover:shadow-[0_18px_40px_rgba(11,15,23,0.08)] md:px-8 md:pt-12 md:pb-9 ${cardMinHeightClass}`}
                    >
                      <div className="flex justify-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0B0F17]/55 px-3 py-1 font-mono text-[9px] tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-all duration-300 group-hover:border-[#B4834E] group-hover:bg-[#B4834E]">
                          <span>Explore</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white transition-colors duration-300">
                          {card.title}
                        </h3>

                        <p className="mt-3 text-base font-medium leading-relaxed text-white/90 transition-colors duration-300 group-hover:text-white md:text-[17px]">
                          {card.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
