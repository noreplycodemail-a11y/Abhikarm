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

  useEffect(() => {
    const canUseCustomCursor = window.matchMedia(
      '(pointer: fine) and (min-width: 768px)'
    ).matches;
    if (!canUseCustomCursor) return;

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
          width: label ? 86 : hoveringLink ? 48 : 44,
          height: label ? 36 : hoveringLink ? 48 : 44,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]"
      >
        <span className="cursor-color-bracket h-7 w-2 shrink-0 border-y-2 border-l-2 border-white" />
        {label ? <span className="whitespace-nowrap">{label}</span> : null}
        <span className="cursor-color-bracket h-7 w-2 shrink-0 border-y-2 border-r-2 border-white" />
      </motion.div>
    </motion.div>
  );
}
