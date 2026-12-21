
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STUDIO_STATS, TICKER_TAGS } from '../data/studioData';

export function AnimatedNumber({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let frame;
    const start = performance.now();
    const duration = 1200;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);

      setCount(Math.round(eased * target));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function StudioStatement() {
  return (
    <section
      id="studio"
      className="w-full bg-white text-[#0B0F17] shadow-[0_-24px_60px_rgba(7,10,16,0.22)]"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 py-20 md:px-10 md:py-28">

        {/* Studio Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
            <span className="h-[1px] w-7 bg-[#B4834E]" />
            <span>OUR PHILOSOPHY</span>
          </div>

          <h2 className="w-full max-w-none font-display text-[clamp(1.3rem,2.35vw,2.25rem)] leading-[1.3] tracking-[-0.02em] text-[#0B0F17] text-left">
            Spaces That Shape the Way We Live.{' '}
            <span className="text-[#8E6234]">At ABHIKARM, we envision and create spaces that balance human experience, environmental sensitivity, technical precision and architectural permanence.</span>
            <br className="hidden lg:block" />{' '}
            <span className="text-[#8E6234]">Our approach goes beyond the physical structure </span>{' '}
            — bringing together people, purpose and place to create environments that inspire, connect and endure.
          </h2>
        </motion.div>

        {/* Architectural Hairline Stats Grid */}
        <div className="mt-14 grid grid-cols-2 border-t border-[#0B0F17] md:mt-20 md:grid-cols-4">
          {STUDIO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
              }}
              className="border-b border-[#E2DFD7] py-7 pr-4 md:border-b-0 md:border-r md:last:border-r-0 md:pl-6 md:first:pl-0"
            >
              <div className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-none tracking-[-0.025em] text-[#0B0F17]">
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                />
              </div>

              <div className="mt-3 font-mono text-[11px] tracking-[0.12em] uppercase text-[#5A606D]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Infinite Minimal Architectural Ticker */}
      <div className="ticker-wrapper overflow-hidden border-y border-[#E2DFD7] bg-[#F7F6F2] py-5">
        <div className="animate-ticker items-center">
          {[...TICKER_TAGS, ...TICKER_TAGS].map((tag, idx) => (
            <span
              key={idx}
              className="flex items-center whitespace-nowrap font-display text-lg text-[#2E3440] md:text-2xl"
            >
              <span className="px-6 md:px-10">{tag}</span>
              <span className="text-sm text-[#B4834E]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
