import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/studioData';

const HOME_SHOWCASE_IDS = [
  'sarojini-nagar-a17-villa',
  'pristine-tower',
  'hotel-cheers-royale-bareilly',
  'kinder-closet-showroom',
  'sports-centre-cantt-lucknow',
  'dr-office-ayodhya',
  'ayodhya-guest-house',
  'hestia-housing-lucknow',
  'residence-aliganj-rati-vyas',
  'hardoi-residence',
];

const HOME_SHOWCASE_PROJECTS = HOME_SHOWCASE_IDS.map((id) =>
  FEATURED_PROJECTS.find((project) => project.id === id)
).filter(Boolean);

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
              Built &amp; Ongoing Projects
            </h2>
          </div>
          

          <Link
            to="/work"
            className="inline-flex w-fit items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[#5A606D] transition-colors hover:text-[#8E6234]"
          >
            <span>View All {FEATURED_PROJECTS.length} Projects</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Zero-Gap 5x2 Mosaic (10 Curated Real Projects) */}
      <div className="grid w-full grid-cols-1 gap-0 bg-[#0B0F17] sm:grid-cols-2 lg:grid-cols-5">
        {HOME_SHOWCASE_PROJECTS.map((item, idx) => {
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
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                  item.imagePositionClass || 'object-center'
                }`}
              />

              {/* Hover Dark Scrim for clear text visibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/70 via-[#070A10]/20 to-[#070A10]/50 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100" />

              {/* Card Content Overlay */}
              <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-6">
                {/* Horizontal project title */}
                <div className="w-full text-center transition-all duration-300 lg:opacity-0 lg:-translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                  <h3 className="mx-auto max-w-[92%] font-sans text-sm font-semibold uppercase tracking-[0.12em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] md:text-base">
                    {item.title}
                  </h3>
                </div>

                {/* Vertical category label */}
                <div className="absolute bottom-6 left-5 flex flex-col items-center gap-4 transition-all duration-300 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                  <span className="block [writing-mode:vertical-rl] rotate-180 font-mono text-[12px] tracking-[0.2em] text-white uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)] md:text-[13px]">
                    {item.verticalTag}
                  </span>
                  <span aria-hidden="true" className="h-8 w-px bg-white/85" />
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
              transition={{ duration: 0.5, delay: (idx % 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[5/4] w-full overflow-hidden border-r border-b border-white/10 bg-[#0B0F17] lg:aspect-square"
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
