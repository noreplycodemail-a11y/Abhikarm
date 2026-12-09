import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [hoveringLink, setHoveringLink] = useState(false);
  const lastTargetRef = useRef(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 460, damping: 32, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 32, mass: 0.45 });

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  // Instant center dot
  const dotX = useSpring(rawX, { stiffness: 900, damping: 42, mass: 0.25 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 42, mass: 0.25 });

  // Smooth trailing outer ring + soft glow
  const ringX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.6 });
  const ringY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.6 });
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;
    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (lastTargetRef.current === e.target) return;
      lastTargetRef.current = e.target;

      const target = e.target.closest('[data-cursor]');
      if (target) {
        setLabel(target.getAttribute('data-cursor') || '');
        setHoveringLink(false);
      } else {
        setLabel('');
        const interactive = e.target.closest('a, button');
        setHoveringLink(Boolean(interactive));
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: label ? 84 : hoveringLink ? 44 : 11,
          height: label ? 34 : hoveringLink ? 44 : 11,
          backgroundColor: label || hoveringLink ? 'transparent' : '#FFFFFF',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="flex items-center justify-center text-[10px] tracking-[0.16em] uppercase text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]"
      >
        {label || hoveringLink ? (
          <div className="flex h-full w-full items-center justify-between gap-2">
            <span className="h-7 w-2 shrink-0 border-y-2 border-l-2 border-white" />
            {label && <span>{label}</span>}
            <span className="h-7 w-2 shrink-0 border-y-2 border-r-2 border-white" />
          </div>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
