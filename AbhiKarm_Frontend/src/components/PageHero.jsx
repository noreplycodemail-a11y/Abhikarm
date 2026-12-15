import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const HERO_EASE = [0.22, 1, 0.36, 1];

export default function PageHero({
  image,
  imageAlt,
  projectCredit,
  breadcrumb,
  backTo,
  backLabel,
  eyebrow,
  title,
  accentTitle,
  description,
  actions,
}) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      ref={sectionRef}
      className="relative isolate mt-16 flex min-h-[340px] items-end overflow-hidden bg-[#0B0F17] text-white sm:min-h-[390px] md:min-h-[450px]"
    >
      {/* Real Project Architectural Background with Subtle Parallax */}
      <motion.img
        initial={{ scale: 1.07 }}
        animate={{ scale: 1.01 }}
        transition={{ duration: 0.95, ease: HERO_EASE }}
        style={{ y: imageY }}
        src={image}
        alt={imageAlt || title}
        className="absolute inset-0 z-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Balanced Contrast Veils (Keep Project Photo Bright & Clear) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#070A10]/65 via-[#070A10]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#070A10]/55 via-transparent to-[#070A10]/15"
      />

      {/* Subtle Architectural Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '180px 180px',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 py-12 md:px-10 md:py-16">
        {/* Top Breadcrumb / Back Navigation & Real Project Credit */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: HERO_EASE }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4"
        >
          {backTo ? (
            <Link
              to={backTo}
              className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-white/85 transition-colors hover:text-[#F0CFA4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{backLabel || 'Back'}</span>
            </Link>
          ) : (
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-white/75"
            >
              <Link to="/" className="transition-colors hover:text-[#F0CFA4]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#F0CFA4]">{breadcrumb || eyebrow}</span>
            </nav>
          )}

          {projectCredit && (
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/75">
              {projectCredit}
            </span>
          )}
        </motion.div>

        {/* Display Headline & Subcopy */}
        <div className="grid items-end gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: HERO_EASE }}
              className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#F0CFA4]"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.15, ease: HERO_EASE }}
                style={{ transformOrigin: 'left' }}
                className="h-px w-8 bg-[#B4834E]"
              />
              <span>{eyebrow}</span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '35%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.14, ease: HERO_EASE }}
                className="font-display text-[clamp(2.3rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.04em] text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.45)]"
              >
                {title}
                {accentTitle && <span className="block text-[#F0CFA4]">{accentTitle}</span>}
              </motion.h1>
            </div>
          </div>

          {(description || actions) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: HERO_EASE }}
              className="flex flex-col gap-4 lg:items-end lg:justify-self-end lg:text-right"
            >
              {description && (
                <p className="max-w-lg text-sm leading-relaxed text-white/85 md:text-base">
                  {description}
                </p>
              )}
              {actions}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
