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
      className={`pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2 will-change-transform ${label ? '' : 'mix-blend-difference'
        }`}
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: label ? 84 : hoveringLink ? 38 : 11,
          height: label ? 32 : hoveringLink ? 38 : 11,
          backgroundColor: label
            ? '#0B0F17'
            : hoveringLink
              ? 'rgba(255, 255, 255, 0.14)'
              : '#FFFFFF',
          borderColor: label
            ? 'rgba(255,255,255,0.3)'
            : hoveringLink
              ? '#FFFFFF'
              : 'transparent',
          borderWidth: label || hoveringLink ? 1.5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="flex items-center justify-center rounded-full text-[10px] tracking-[0.16em] uppercase text-white shadow-sm"
      >
        {label && <span>{label}</span>}
      </motion.div>
    </motion.div>
  );
}
