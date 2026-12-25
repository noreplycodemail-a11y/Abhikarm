import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STUDIO_INFO } from '../data/studioData';

const LOADING_PHASES = [
  'Envisioning',
  'Designing',
  'Engineering',
  'Crafting',
  'Welcome',
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2400;

    let raf;
    let timeoutId;
    const tick = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      // Balanced pacing so every word gets even ~480ms readability without feeling slow
      const eased =
        elapsed < 0.5
          ? 2 * elapsed * elapsed
          : 1 - Math.pow(-2 * elapsed + 2, 2) / 2;
      const smooth = 0.65 * elapsed + 0.35 * eased;
      const currentProgress = Math.round(smooth * 100);

      setProgress(currentProgress);

      if (currentProgress < 20) setTextIndex(0);
      else if (currentProgress < 40) setTextIndex(1);
      else if (currentProgress < 60) setTextIndex(2);
      else if (currentProgress < 80) setTextIndex(3);
      else setTextIndex(4);

      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeoutId = setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 480);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden border-b border-[#B4834E]/50 bg-[#F5F1E8] px-6 py-7 text-[#0B0F17] md:px-12 md:py-10"
        >
          {/* Ambient Warm Architectural Aura */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B4834E]/[0.14] blur-[140px]" />
            <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-[#D8C5A8]/40 blur-[120px]" />
            <div className="absolute -right-32 -bottom-32 h-[420px] w-[420px] rounded-full bg-[#E6D7BE]/45 blur-[120px]" />
          </div>

          {/* 5-Column Architectural Drafting Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-5"
          >
            <div className="h-full border-r border-[#0B0F17]/[0.055]" />
            <div className="h-full border-r border-[#0B0F17]/[0.055]" />
            <div className="h-full border-r border-[#0B0F17]/[0.055]" />
            <div className="h-full border-r border-[#0B0F17]/[0.055]" />
            <div className="h-full" />
          </div>

          {/* Subtle Animated Blueprint Crosshair */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px origin-center bg-gradient-to-r from-transparent via-[#8E6234]/25 to-transparent"
          />

          {/* Top Bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative z-10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-[#424852] uppercase md:text-[11px]"
          >
            <span className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8E6234] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8E6234]" />
              </span>
              <span>{STUDIO_INFO.name} Studio · Est. 1997</span>
            </span>
            <span className="text-[#6A707A]">{STUDIO_INFO.location}</span>
          </motion.div>

          {/* Centerpiece Stage */}
          <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center">
            {/* Architectural Framed Logo Stage */}
            <div className="relative flex items-center justify-center px-10 py-8 md:px-14 md:py-10">
              {/* Rotating Outer Orbital Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute h-64 w-64 rounded-full border border-dashed border-[#8E6234]/30 md:h-80 md:w-80"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute h-80 w-80 rounded-full border border-[#0B0F17]/[0.08] md:h-[24rem] md:w-[24rem]"
              />

              {/* Architectural Corner Viewfinder Brackets */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center border border-[#0B0F17]/10 bg-white/75 px-8 py-6 shadow-[0_20px_50px_rgba(11,15,23,0.06)] backdrop-blur-md md:px-12 md:py-7"
              >
                <span className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#8E6234]" />
                <span className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#8E6234]" />
                <span className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#8E6234]" />
                <span className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#8E6234]" />

                <motion.span
                  initial={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative inline-flex"
                >
                  <img
                    src={STUDIO_INFO.logoDark}
                    alt="Abhikarm — The Architect Studio"
                    className="h-20 w-auto object-contain brightness-0 md:h-24"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[13%] top-[33%] aspect-square w-[6%] rounded-full border border-white bg-[#B4834E]"
                  />
                </motion.span>
              </motion.div>
            </div>

            {/* Unclipped Animated Editorial Phase Word */}
            <div className="mt-5 flex min-h-[56px] items-center justify-center overflow-hidden px-4 py-1 md:min-h-[68px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={textIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-serif text-3xl italic leading-[1.2] tracking-[-0.01em] text-[#8E6234] md:text-5xl"
                >
                  {LOADING_PHASES[textIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Architectural Drafting Scale Progress */}
            <div className="mt-5 w-64 sm:w-80 md:w-96">
              <div className="relative h-[2px] w-full overflow-hidden bg-[#0B0F17]/12">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#8E6234] via-[#B4834E] to-[#0B0F17]"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-[#5A606D] uppercase">
                <span>Preparing Studio</span>
                <span className="tabular-nums font-medium text-[#8E6234]">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#0B0F17]/10 pt-4 font-mono text-[10px] tracking-[0.18em] text-[#5A606D] uppercase md:text-[11px]"
          >
            <span>Architecture · Urban Design · Interiors · Vastu</span>
            <span className="hidden font-medium text-[#8E6234] sm:inline">
              Beyond Architecture.
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
