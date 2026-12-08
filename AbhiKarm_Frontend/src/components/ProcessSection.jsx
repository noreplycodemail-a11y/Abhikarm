import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS, TESTIMONIALS } from '../data/studioData';

export default function ProcessSection() {
  const [quoteIdx, setQuoteIdx] = useState(0);

  const prevQuote = () =>
    setQuoteIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextQuote = () => setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length);

  return (
    <section id="process-steps" className="bg-[#101520] text-[#F7F6F2]">
      {/* 4-Step Minimal Process (Dark Contrast Band) */}
      <div className="mx-auto max-w-[1380px] px-5 py-20 md:px-10 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#E6C59C]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>How We Work</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-white">
              From brief to built
            </h2>
          </div>
          <span className="font-mono text-xs tracking-[0.08em] uppercase text-white/55">
            Four structured phases
          </span>
        </div>

        <div className="grid grid-cols-1 border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative border-b border-white/10 py-8 pr-6 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:pl-7 lg:first:pl-0"
            >
              <div className="absolute top-0 left-0 h-[2px] w-0 bg-[#E6C59C] transition-all duration-500 group-hover:w-full" />
              <span className="font-mono text-xs tracking-[0.16em] text-[#E6C59C]">
                {step.num}
              </span>
              <h3 className="mt-5 font-display text-3xl tracking-[-0.015em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{step.line}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Minimal Client Quote Switcher (Crisp White Contrast Band) */}
      <div className="border-t border-[#E2DFD7] bg-white text-[#0B0F17]">
        <div className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
                <span className="h-[1px] w-7 bg-[#B4834E]" />
                <span>Client Voices</span>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={prevQuote}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2DFD7] text-[#0B0F17] transition-colors hover:border-[#0B0F17] hover:bg-[#0B0F17] hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={nextQuote}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2DFD7] text-[#0B0F17] transition-colors hover:border-[#0B0F17] hover:bg-[#0B0F17] hover:text-white cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="ml-2 font-mono text-xs tabular-nums text-[#5A606D]">
                  0{quoteIdx + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>
            </div>

            <div className="min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={quoteIdx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="font-display text-[clamp(1.45rem,2.7vw,2.3rem)] leading-[1.25] tracking-[-0.015em] text-[#0B0F17]">
                    “{TESTIMONIALS[quoteIdx].quote}”
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3 font-mono text-xs tracking-[0.1em] uppercase">
                    <span className="font-medium text-[#0B0F17]">
                      {TESTIMONIALS[quoteIdx].name}
                    </span>
                    <span className="text-[#B4834E]">·</span>
                    <span className="text-[#5A606D]">{TESTIMONIALS[quoteIdx].role}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
