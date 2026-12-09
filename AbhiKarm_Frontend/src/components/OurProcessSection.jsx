import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
// Yahan PNG image import ki hai
import processPng from '../assets/Proces.png'; 
import { smoothScrollTo } from '../utils/scroll';

const PROCESS_ITEMS = [
  {
    id: 'listen',
    title: 'Listen & Collaborate',
    description:
      'In this discovery phase, Abhikarm listens closely to your vision, functional needs, and budget. We study site topography, climate patterns, and Vastu alignment to establish a clear, grounded project brief.',
  },
  {
    id: 'envision',
    title: 'Envision & Design',
    description:
      'In this creative phase, our studio develops spatial floor plans, 3D architectural massing, and tactile material palettes. We present facade concepts, daylight studies, and detailed 3D visuals—refining every selection together.',
  },
  {
    id: 'partner',
    title: 'Partner & Build',
    description:
      'From precision working drawings and structural engineering to active site supervision and turnkey execution, we collaborate closely with craftsmen and contractors to bring the design to life on schedule.',
  },
];

export default function OurProcessSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggleItem = (idx) => {
    setOpenIdx((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-[#E2DFD7] bg-[#F9F8F6] py-8 text-[#0B0F17] md:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-7">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 max-w-[900px]"
        >
          <div className="mb-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#0B0F17]">
            Our Process
          </div>
          <h2 className="font-display text-[clamp(1.75rem,2.5vw,2.15rem)] font-normal leading-[1.25] tracking-[-0.025em] text-[#0B0F17]">
            Our process starts with the first conversation and continues through handover, guided by
            a deep understanding of client goals and site-specific opportunities.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="order-2 flex w-full flex-col justify-end lg:order-1 lg:min-h-[470px]">
            <div>
              {PROCESS_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.id} className="border-b border-[#D8D6D1]">
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="font-display text-lg font-normal tracking-[-0.01em] text-[#0B0F17] transition-colors group-hover:text-[#8E6234] md:text-xl">
                        {item.title}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#0B0F17]/70 transition-colors group-hover:text-[#8E6234]">
                        {isOpen ? (
                          <Minus className="h-5 w-5 stroke-[1.5]" />
                        ) : (
                          <Plus className="h-5 w-5 stroke-[1.5]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="max-w-xl overflow-hidden"
                        >
                          <p className="pb-6 pt-1 text-sm leading-relaxed text-[#5A606D] md:text-[15px]">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => smoothScrollTo('#work')}
                className="group inline-flex items-center gap-3 text-sm font-medium text-[#0B0F17] transition-colors duration-300 hover:text-[#8E6234] cursor-pointer"
              >
                <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#8E6234]">See our work in action</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex items-center justify-center lg:order-2 lg:min-h-[470px]"
          >
            <img
              src={processPng}
              alt="Architectural process visualization"
              className="h-auto w-full max-w-[650px] select-none object-contain mix-blend-multiply"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}