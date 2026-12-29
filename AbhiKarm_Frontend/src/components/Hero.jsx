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

function HeroSlideImage({ slide, transitionProps, className }) {
  return (
    <AnimatePresence mode="sync">
      <motion.img
        key={slide.image}
        src={slide.image}
        alt={slide.title}
        decoding="async"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transitionProps}
        className={className}
      />
    </AnimatePresence>
  );
}

const SLIDE_TRANSITION = {
  opacity: { duration: 0.9, ease: 'easeInOut' },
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
      const nextEl = el.nextElementSibling;
      const next = nextEl
        ? Math.min(Math.max((vh - nextEl.getBoundingClientRect().top) / Math.max(el.offsetHeight, 1), 0), 1)
        : Math.min(Math.max((window.scrollY - overflowHeight) / vh, 0), 1);
      if (Math.abs(coverProgress.get() - next) > 0.001) {
        coverProgress.set(next);
      }
    };

    const scheduleFallbackProgress = () => {
      if (window.__lenis || rafId) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateBounds();
    updateProgress();

    const ro = new ResizeObserver(() => {
      updateBounds();
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    });
    ro.observe(el);

    const onResize = () => {
      updateBounds();
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    let detachLenis = null;
    const attachLenis = () => {
      detachLenis?.();
      const lenis = window.__lenis;
      if (lenis?.on) {
        detachLenis = lenis.on('scroll', updateProgress);
      }
    };
    attachLenis();

    window.addEventListener('abhikarm:lenis-ready', attachLenis);
    window.addEventListener('scroll', scheduleFallbackProgress, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      detachLenis?.();
      ro.disconnect();
      window.removeEventListener('abhikarm:lenis-ready', attachLenis);
      window.removeEventListener('scroll', scheduleFallbackProgress);
      window.removeEventListener('resize', onResize);
    };
  }, [coverProgress]);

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
      className="sticky z-[1] mt-20 min-h-[50svh] w-full overflow-hidden bg-[#0B0F17] text-white md:h-[calc(100svh-5rem)] md:min-h-[560px]"
    >
      {/* Background Stage */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B0F17]">
        <div className="relative h-full w-full">
          <HeroSlideImage
            slide={activeSlide}
            transitionProps={SLIDE_TRANSITION}
            className="absolute inset-0 h-full w-full object-cover object-top will-change-[opacity]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/72 via-transparent via-[45%] to-transparent" />

          {/* Dynamic dimming overlay */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: curtainShadowOpacity }}
            className="pointer-events-none absolute inset-0 bg-[#070A10]"
          />
        </div>
      </div>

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

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[50svh] max-w-[1380px] flex-col justify-end px-4 pt-8 pb-6 sm:px-5 md:h-full md:px-10 md:pb-8">
        {/* Bottom Bar: Info + Dots + Down Arrow + CTAs */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-20 mt-auto grid grid-cols-1 gap-4 pt-2 md:grid-cols-[1fr_auto_1fr] md:items-end md:gap-6 md:pt-6"
        >
          {/* Left Side: Slide Info & Dots */}
          <div className="min-h-[44px] md:min-h-[54px]">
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

          {/* Center: Down Scroll Arrow */}
          <div className="flex justify-center md:pb-1">
            <motion.button
              type="button"
              aria-label="Scroll to studio section"
              onClick={() => smoothScrollTo('#studio')}
              whileHover={{ y: 3 }}
              className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/55 bg-[#0B0F17]/35 text-white/95 backdrop-blur-sm transition-colors hover:bg-white hover:text-[#0B0F17] cursor-pointer md:h-11 md:w-11"
            >
              <ArrowDown className="h-4 w-4 md:h-5 md:w-5" />
            </motion.button>
          </div>

          {/* Right Side: CTAs */}
          <div className="grid grid-cols-2 items-center gap-3 md:flex md:flex-wrap md:justify-end">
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