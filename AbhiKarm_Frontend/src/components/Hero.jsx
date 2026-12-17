import { useEffect, useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_HIGHLIGHTS } from '../data/studioData';
import { smoothScrollTo } from '../utils/scroll';

function HeroSlideImage({ slide, variant, transitionProps, className }) {
  return (
    <AnimatePresence mode="sync">
      <motion.img
        key={`${variant}-${slide.image}`}
        src={slide.image}
        alt={slide.title}
        decoding="async"
        initial={{ opacity: 0, scale: variant === 'mobile' ? 1.04 : 1.08 }}
        animate={{ opacity: 1, scale: 1.0 }}
        exit={{ opacity: 0 }}
        transition={transitionProps}
        className={className}
      />
    </AnimatePresence>
  );
}

const SLIDE_TRANSITION = {
  opacity: { duration: 1.0, ease: 'easeInOut' },
  scale: { duration: 5.4, ease: 'easeOut' },
};

export default function Hero({ ready, onOpenContact }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [stickyTop, setStickyTop] = useState(0);
  const coverProgress = useMotionValue(0);

  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let rafId = 0;
    let overflowHeight = 0;

    const updateBounds = () => {
      const vh = Math.max(window.innerHeight, 1);
      overflowHeight = Math.max(el.offsetHeight - vh, 0);
      const nextTop = Math.round(-overflowHeight);
      setStickyTop((prev) => (prev === nextTop ? prev : nextTop));
    };

    const updateProgress = () => {
      rafId = 0;
      const vh = Math.max(window.innerHeight, 1);
      const next = Math.min(Math.max((window.scrollY - overflowHeight) / vh, 0), 1);
      coverProgress.set(next);
    };

    const scheduleProgress = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateBounds();
    updateProgress();

    const ro = new ResizeObserver(() => {
      updateBounds();
      scheduleProgress();
    });
    ro.observe(el);

    const onResize = () => {
      updateBounds();
      scheduleProgress();
    };

    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', scheduleProgress);
      window.removeEventListener('resize', onResize);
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

  const activeSlide = HERO_HIGHLIGHTS[activeIdx];

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{ top: `${stickyTop}px` }}
      className="sticky z-[1] flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#0B0F17] text-white lg:min-h-[115svh]"
    >
      {/* Desktop Background Stage */}
      <motion.div
        style={{ scale: stageScale }}
        className="absolute inset-0 hidden h-full will-change-transform transform-gpu md:block"
      >
        <HeroSlideImage
          slide={activeSlide}
          variant="desktop"
          transitionProps={SLIDE_TRANSITION}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />

        <div className="absolute inset-0 bg-[#070A10]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070A10]/25 via-transparent via-[45%] to-[#070A10]/60" />

        {/* Dynamic dimming overlay */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: curtainShadowOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#070A10]"
        />
      </motion.div>

      {/* Architectural Vertical Grid Lines (5 Columns) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] grid grid-cols-5"
      >
        <div className="h-full border-r border-white/35" />
        <div className="h-full border-r border-white/35" />
        <div className="h-full border-r border-white/35" />
        <div className="h-full border-r border-white/35" />
        <div className="h-full" />
      </div>

      {/* Mobile Full-Width 16:9 Architectural Background Stage (Uncropped Below Navbar) */}
      <div className="relative z-[1] mt-20 aspect-[16/9] max-h-[42svh] w-full shrink-0 overflow-hidden bg-[#070A10] md:hidden">
        <HeroSlideImage
          slide={activeSlide}
          variant="mobile"
          transitionProps={SLIDE_TRANSITION}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0F17]/25 via-transparent via-[55%] to-[#0B0F17]"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col px-4 pt-3 pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:px-5 md:min-h-[100svh] md:flex-none md:px-10 md:pt-0 md:pb-12 lg:min-h-[115svh]">
        
        {/* Center Text Area */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="flex flex-1 flex-col items-center justify-center px-2 py-2 text-center md:px-6 md:pt-24 md:pb-6 lg:relative lg:top-32 lg:h-[100svh] lg:min-h-[560px] lg:flex-none lg:pt-24 lg:pb-0"
        >
          {/* Heading - Font size optimized to fit in one line, tracking reduced */}
          <div className="w-full max-w-[1280px] px-1 py-1">
            <motion.h1
              initial={{ y: '105%' }}
              animate={ready ? { y: '0%' } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto font-display text-[clamp(2rem,4.7vw,4.75rem)] font-semibold leading-[1.08] tracking-[0.02em] text-white md:tracking-[0.04em] md:whitespace-nowrap [word-spacing:0.05em] [text-shadow:0_4px_26px_rgba(0,0,0,0.85)]"
            >
              Create. Design. Inspire.
            </motion.h1>
          </div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={ready ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="my-3.5 h-[1px] w-12 bg-white/60 md:my-10 md:w-14"
          />

          {/* Subtext - Increased Font Size */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.4 }}
            className="max-w-2xl text-[15px] font-normal tracking-[0.04em] text-white/95 [text-shadow:0_2px_16px_rgba(0,0,0,0.85)] sm:text-lg md:text-2xl"
          >
            We’re an architecture firm helping growing organizations.
          </motion.p>

          <motion.button
            type="button"
            aria-label="Scroll to studio section"
            onClick={() => smoothScrollTo('#studio')}
            whileHover={{ y: 3 }}
            className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white/90 transition-colors hover:bg-white hover:text-[#0B0F17] cursor-pointer md:mt-8 lg:mt-18"
          >
            <ArrowDown className="h-5 w-5" />
          </motion.button>
        </motion.div>

        {/* Bottom Bar: Info + Dots + CTAs */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="mt-auto flex flex-col gap-4 pt-2 md:flex-row md:items-end md:justify-between md:gap-6 md:pt-6"
        >
          {/* Left Side: Slide Info & Dots */}
          <div className="min-h-[44px] flex-1 md:min-h-[54px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col gap-1 [text-shadow:0_2px_14px_rgba(0,0,0,0.9)]"
              >
                <span className="font-mono text-[9px] font-semibold tracking-[0.14em] uppercase text-[#F7CE86] md:text-[10px] md:tracking-[0.18em]">
                  {HERO_HIGHLIGHTS[activeIdx].label}
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-sm font-semibold text-white md:text-base">
                    {HERO_HIGHLIGHTS[activeIdx].title}
                  </span>
                  <span className="font-mono text-[10px] text-white/95 md:text-xs">
                    — {HERO_HIGHLIGHTS[activeIdx].meta}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Dots */}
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

          {/* Right Side: CTAs */}
          <div className="grid grid-cols-2 items-center gap-3 md:flex md:flex-wrap">
            <button
              type="button"
              onClick={() => smoothScrollTo('#work')}
              data-cursor="VIEW"
              className="group inline-flex min-h-12 items-center justify-center gap-2 bg-white px-4 py-3 text-[10px] font-mono tracking-[0.11em] uppercase text-[#0B0F17] shadow-lg transition-colors duration-300 hover:bg-[#B4834E] hover:text-white cursor-pointer md:px-6 md:py-3.5 md:text-xs md:tracking-[0.14em]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="group inline-flex min-h-12 items-center justify-center gap-2 border border-white/60 bg-[#0B0F17]/40 px-4 py-3 text-[10px] font-mono tracking-[0.11em] uppercase text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0B0F17] cursor-pointer md:px-6 md:py-3.5 md:text-xs md:tracking-[0.14em]"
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