import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STUDIO_INFO } from '../data/studioData';

// Loading ke dauran dikhne wale words
const LOADING_TEXTS = [
  'Initializing',
  'Designing',
  'Engineering',
  'Refining',
  'Ready',
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1800; // Thoda slow kiya taaki words padhne ka time mile

    let raf;
    let timeoutId;
    const tick = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const currentProgress = Math.round(eased * 100);
      
      setProgress(currentProgress);

      // Text index update based on progress
      if (currentProgress < 20) setTextIndex(0);
      else if (currentProgress < 45) setTextIndex(1);
      else if (currentProgress < 70) setTextIndex(2);
      else if (currentProgress < 95) setTextIndex(3);
      else setTextIndex(4);

      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timeoutId = setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 400);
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
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0B0F17] text-[#F7F6F2] px-6 py-8 md:px-12 md:py-10 overflow-hidden"
        >
          {/* Ambient background glows */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-[#B4834E]/10 blur-[120px]" />
            <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#B4834E]/5 blur-[120px]" />
            <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.02] blur-[100px]" />
          </div>

          {/* Grid overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #F7F6F2 1px, transparent 1px), linear-gradient(to bottom, #F7F6F2 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />

          {/* Top bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-white/60"
          >
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B4834E] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#B4834E]" />
              </span>
              {STUDIO_INFO.name} STUDIO
            </span>
            <span>{STUDIO_INFO.location}</span>
          </motion.div>

          {/* Center content */}
          <div className="relative flex flex-col items-center gap-10">
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute h-48 w-48 rounded-full border border-dashed border-[#B4834E]/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#B4834E]/10"
              />
              <motion.img
                src={STUDIO_INFO.logoLight}
                alt="Abhikarm"
                initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="relative z-10 h-28 md:h-32 w-auto object-contain"
              />
            </div>

            {/* Animated Creative Text replacing the number */}
            <div className="h-12 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={textIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="font-display text-4xl md:text-5xl text-[#F0CFA4] tracking-tight"
                >
                  {LOADING_TEXTS[textIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Premium Progress Bar */}
            <div className="w-64 md:w-80 mt-2">
              <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#B4834E] via-[#D9A96B] to-[#F0CFA4]"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.05 }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[9px] tracking-[0.2em] uppercase text-white/40">
                <span>Please Wait</span>
                <span>Loading Assets</span>
              </div>
            </div>
          </div>

          {/* Bottom bar (percentage removed from here) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex items-end justify-between"
          >
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-white/50">
              Architecture · Interiors · Vastu
            </span>
            {/* Bottom right percentage text is removed as requested */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}