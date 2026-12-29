import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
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
              Built &amp; ongoing Projects
            </h2>
          </div>
          

          {/* <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#5A606D]">
            10 Practice Sectors
          </p> */}
        </div>
      </div>

      {/* Zero-Gap Mosaic (5 Columns on Desktop) */}
      {/* Changed lg:grid-cols-4 to lg:grid-cols-5 */}
      <div className="grid w-full grid-cols-1 gap-0 bg-[#0B0F17] sm:grid-cols-2 lg:grid-cols-5">
        {FEATURED_PROJECTS.map((item, idx) => {
          const targetRoute =
            item.detailRoute || (idx === 0 ? '/projects/csjm-community-centre' : null);

          const cardInner = (
            <>
              {/* Architectural Photo */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Hover Dark Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/90 via-[#070A10]/35 to-[#070A10]/15 transition-opacity duration-400 lg:opacity-0 lg:group-hover:opacity-100" />

              {/* Card Content Overlay */}
              <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-6">
                {/* Horizontal project title */}
                <div className="w-full text-center transition-all duration-300 lg:opacity-0 lg:-translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                  <h3 className="mx-auto max-w-[90%] font-sans text-sm font-medium uppercase tracking-[0.12em] text-white md:text-base">
                    {item.title}
                  </h3>
                </div>

                {/* Vertical category label */}
                <div className="absolute bottom-6 left-5 flex flex-col items-center gap-4 transition-all duration-300 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                  <span className="block [writing-mode:vertical-rl] rotate-180 font-mono text-[12px] tracking-[0.2em] text-white uppercase md:text-[13px]">
                    {item.verticalTag}
                  </span>
                  <span aria-hidden="true" className="h-8 w-px bg-white/80" />
                </div>
              </div>
            </>
          );

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              // Delay calculation adjusted for 5 items per row
              transition={{ duration: 0.5, delay: (idx % 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              // Slightly adjusted height for 5 columns so they don't look too stretched
              className="group relative h-[280px] w-full overflow-hidden border-r border-b border-white/10 bg-[#0B0F17] sm:h-[300px] lg:h-[340px]"
            >
              {targetRoute ? (
                <Link
                  to={targetRoute}
                  className="relative block h-full w-full text-left cursor-pointer"
                >
                  {cardInner}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="relative block h-full w-full text-left cursor-pointer"
                >
                  {cardInner}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}