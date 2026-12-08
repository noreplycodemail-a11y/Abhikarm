import { useEffect, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { HERO_HIGHLIGHTS } from '../data/studioData';
import { smoothScrollTo } from '../utils/scroll';

export default function Hero({ ready }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const coverProgress = useMotionValue(0);

  useEffect(() => {
    const updateProgress = () => {
      const vh = Math.max(window.innerHeight, 1);
      const next = Math.min(Math.max(window.scrollY / vh, 0), 1);
      coverProgress.set(next);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [coverProgress]);

  const stageScale = useTransform(coverProgress, [0, 1], [1, 0.96]);
  const contentY = useTransform(coverProgress, [0, 1], ['0px', '-40px']);
  const contentOpacity = useTransform(coverProgress, [0, 0.85], [1, 0.25]);
  const curtainShadowOpacity = useTransform(coverProgress, [0, 1], [0, 0.45]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_HIGHLIGHTS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="sticky top-0 z-[1] h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#0B0F17] text-white"
    >
      {/* Background Stage (gently recedes as StudioStatement slides up over Hero) */}
      <motion.div
        style={{ scale: stageScale }}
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
            className="absolute inset-0 h-full w-full object-cover object-[60%_center] will-change-transform md:object-center"
          />
        </AnimatePresence>

        {/* Subtle light scrim so architectural photos stay bright while text remains crisp */}
        <div className="absolute inset-0 bg-[#070A10]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070A10]/25 via-transparent via-[45%] to-[#070A10]/60" />

        {/* Dynamic dimming overlay as the next section covers Hero */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: curtainShadowOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#070A10]"
        />
      </motion.div>

      {/* Architectural Vertical Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] grid grid-cols-4"
      >
        <div className="h-full border-r border-white/35" />
        <div className="h-full border-r border-white/35" />
        <div className="h-full border-r border-white/35" />
        <div className="h-full" />
      </div>

      {/* Centered Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1380px] flex-col items-center justify-center px-4 pt-16 text-center sm:px-5 md:px-10 md:pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/30 bg-[#070A10]/80 px-3 py-1.5 font-mono text-[9px] leading-none tracking-[0.14em] uppercase text-[#F7CE86] backdrop-blur-md shadow-md md:mb-7 md:px-4 md:text-[11px] md:tracking-[0.18em]"
        >
          <span className="h-[1px] w-5 shrink-0 bg-[#F7CE86] md:w-6" />
          <span className="truncate">Abhikarm · The Architect Studio</span>
        </motion.div>

        <div className="overflow-hidden px-1 py-1">
          <motion.h1
            initial={{ y: '105%' }}
            animate={ready ? { y: '0%' } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(1.5rem,4.5vw,3.65rem)] font-semibold leading-[1.2] tracking-[0.14em] text-white [word-spacing:0.18em] [text-shadow:0_4px_26px_rgba(0,0,0,0.85)] sm:tracking-[0.22em] md:tracking-[0.26em]"
          >
            Create. Design. Inspire.
          </motion.h1>
        </div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={ready ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="my-5 h-[1px] w-12 bg-white/60 md:my-7 md:w-14"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.4 }}
          className="max-w-xl text-sm font-normal tracking-[0.04em] text-white/90 [text-shadow:0_2px_16px_rgba(0,0,0,0.85)] sm:text-base md:text-lg"
        >
          We’re an architecture firm helping growing organizations.
        </motion.p>
      </motion.div>

      {/* Bottom Slide Dots + Scroll Cue */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1380px] items-center justify-between px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-5 md:px-10 md:pb-10"
      >
        <div className="flex items-center gap-2">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              aria-label={`Show ${item.title}`}
              onClick={() => setActiveIdx(idx)}
              className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIdx ? 'w-9 bg-[#F7CE86]' : 'w-4 bg-white/45 hover:bg-white/85'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => smoothScrollTo('#studio')}
          className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/85 transition-colors hover:text-[#F7CE86] cursor-pointer [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]"
        >
          Scroll ↓
        </button>
      </motion.div>
    </section>
  );
}
