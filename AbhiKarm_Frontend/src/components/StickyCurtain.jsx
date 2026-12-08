import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

/**
 * Wraps a section in a sticky curtain layer matching the Hero -> StudioStatement
 * scroll-cover transition: tall sections scroll naturally to their bottom edge
 * before pinning, subtly receding and dimming as the next section slides over.
 */
export default function StickyCurtain({ zIndex, children, isLast = false }) {
  const layerRef = useRef(null);
  const [stickyTop, setStickyTop] = useState(0);
  const coverProgress = useMotionValue(0);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const update = () => {
      const vh = Math.max(window.innerHeight, 1);
      const height = el.offsetHeight;
      setStickyTop(Math.min(0, vh - height));

      if (isLast) {
        coverProgress.set(0);
        return;
      }

      const nextEl = el.nextElementSibling;
      if (!nextEl) {
        coverProgress.set(0);
        return;
      }

      const nextTop = nextEl.getBoundingClientRect().top;
      const nextProgress = Math.min(Math.max((vh - nextTop) / vh, 0), 1);
      coverProgress.set(nextProgress);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [coverProgress, isLast]);

  const contentScale = useTransform(coverProgress, [0, 1], [1, 0.97]);
  const dimOpacity = useTransform(coverProgress, [0, 1], [0, 0.16]);

  return (
    <div
      ref={layerRef}
      data-curtain-layer
      style={{ position: 'sticky', top: `${stickyTop}px`, zIndex }}
      className="relative overflow-x-clip bg-[#F7F6F2] shadow-[0_-22px_55px_rgba(7,10,16,0.16)]"
    >
      <motion.div
        style={isLast ? undefined : { scale: contentScale }}
        className="origin-center will-change-transform"
      >
        {children}
      </motion.div>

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
