import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_HIGHLIGHTS } from '../data/studioData';
import { smoothScrollTo } from '../utils/scroll';

export default function Hero({ ready, onOpenContact }) {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_HIGHLIGHTS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const scrollToWork = () => {
    smoothScrollTo('#work');
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#0B0F17] text-white"
    >
      {/* Synced Ken Burns Architectural Slideshow + GPU Scroll Parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 will-change-transform transform-gpu"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_HIGHLIGHTS[activeIdx].image}
            src={HERO_HIGHLIGHTS[activeIdx].image}
            alt={HERO_HIGHLIGHTS[activeIdx].title}
            decoding="async"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: 'easeInOut' },
              scale: { duration: 5.4, ease: 'easeOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        </AnimatePresence>

        {/* Localized lower-left + bottom scrim so text stays crystal clear even over bright daylight facades */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/90 via-[#070A10]/45 via-[52%] to-black/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_74%,rgba(7,10,16,0.72)_0%,rgba(7,10,16,0.28)_48%,transparent_78%)]" />
      </motion.div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1380px] flex-col justify-end px-5 pb-8 md:px-10 md:pb-12">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/30 bg-[#070A10]/80 px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#F7CE86] backdrop-blur-md shadow-md"
          >
            <span className="h-[1px] w-6 bg-[#F7CE86]" />
            <span>Abhikarm · The Architect Studio</span>
          </motion.div>

          <div className="overflow-hidden pb-2 pt-2">
            <motion.h1
              initial={{ y: '105%' }}
              animate={ready ? { y: '0%' } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.6rem,6.6vw,5.8rem)] leading-[1.1] tracking-[-0.025em] text-white [text-shadow:0_4px_26px_rgba(0,0,0,0.85)] pr-2"
            >
              Architecture shaped by{' '}
              <span className="italic font-light text-[#F7CE86] [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]">
                light
              </span>{' '}
              &amp;{' '}
              <span className="italic font-light text-[#F7CE86] [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]">
                climate.
              </span>
            </motion.h1>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-col gap-6 pt-5 md:mt-14 md:flex-row md:items-end md:justify-between"
        >
          {/* Rotating Live Highlight + Slide Dots */}
          <div className="min-h-[54px] flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col gap-1 [text-shadow:0_2px_14px_rgba(0,0,0,0.9)]"
              >
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F7CE86]">
                  {HERO_HIGHLIGHTS[activeIdx].label}
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-base font-semibold text-white">
                    {HERO_HIGHLIGHTS[activeIdx].title}
                  </span>
                  <span className="font-mono text-xs text-white/95">
                    — {HERO_HIGHLIGHTS[activeIdx].meta}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-3 flex items-center gap-2">
              {HERO_HIGHLIGHTS.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIdx ? 'w-10 bg-[#F7CE86]' : 'w-5 bg-white/50 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Minimal CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToWork}
              data-cursor="VIEW"
              className="group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-[#0B0F17] shadow-lg transition-colors duration-300 hover:bg-[#B4834E] hover:text-white cursor-pointer"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="group inline-flex items-center gap-2.5 border border-white/60 bg-[#0B0F17]/40 px-6 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0B0F17] cursor-pointer"
            >
              <span>Consult</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
