import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

/**
 * Wraps a section in a GPU-friendly sticky curtain layer matching the Hero -> StudioStatement
 * scroll-cover transition without forcing layout thrashing or whole-tree scale re-rasterization.
 */
export default function StickyCurtain({ zIndex, children, isLast = false }) {
  const layerRef = useRef(null);
  const [stickyTop, setStickyTop] = useState(0);
  const coverProgress = useMotionValue(0);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    let rafId = 0;

    const updateStickyTop = () => {
      const vh = Math.max(window.innerHeight, 1);
      const nextTop = Math.round(Math.min(0, vh - el.offsetHeight));
      setStickyTop((prev) => (prev === nextTop ? prev : nextTop));
    };

    const updateProgress = () => {
      rafId = 0;
      if (isLast) {
        coverProgress.set(0);
        return;
      }

      const nextEl = el.nextElementSibling;
      if (!nextEl) {
        coverProgress.set(0);
        return;
      }

      const vh = Math.max(window.innerHeight, 1);
      const nextTop = nextEl.getBoundingClientRect().top;
      const nextProgress = Math.min(Math.max((vh - nextTop) / vh, 0), 1);
      coverProgress.set(nextProgress);
    };

    const scheduleProgress = () => {
      if (isLast || rafId) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateStickyTop();
    updateProgress();

    const ro = new ResizeObserver(() => {
      updateStickyTop();
      scheduleProgress();
    });
    ro.observe(el);

    const onResize = () => {
      updateStickyTop();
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
  }, [coverProgress, isLast]);

  const dimOpacity = useTransform(coverProgress, [0, 1], [0, 0.16]);

  return (
    <div
      ref={layerRef}
      data-curtain-layer
      style={{ position: 'sticky', top: `${stickyTop}px`, zIndex }}
      className="relative overflow-x-clip bg-[#F7F6F2] shadow-[0_-18px_40px_rgba(7,10,16,0.14)]"
    >
      <div>{children}</div>

      {!isLast && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#070A10]"
        />
      )}
    </div>
  );
}
