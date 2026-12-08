import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import procesSvg from '../assets/Proces.svg';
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
      className="relative border-t border-[#E2DFD7] bg-white py-20 text-[#0B0F17] md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        
        {/* Top Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-4xl md:mb-20"
        >
          {/* Small Label */}
          <div className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
            <span className="h-[1px] w-6 bg-[#8E6234]" />
            How We Work
          </div>

          {/* Main Heading */}
          <h2 className="font-display text-4xl font-normal leading-[1.15] tracking-[-0.02em] text-[#0B0F17] sm:text-5xl md:text-6xl">
            Designing spaces that inspire.
          </h2>

          {/* Subtext / Intro Paragraph */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5A606D] md:text-lg">
            Our process starts with the first conversation and continues through handover, guided by
            a deep understanding of client goals and site-specific opportunities.
          </p>
        </motion.div>

        {/* Bottom Split: Left Accordion + Right Wireframe SVG */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          
          {/* Left Accordion + CTA */}
          <div className="w-full">
            <div className="border-t border-[#E2DFD7]">
              {PROCESS_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.id} className="border-b border-[#E2DFD7]">
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-start justify-between gap-4 py-7 text-left cursor-pointer"
                    >
                      <div className="flex items-start gap-6">
                        {/* Step Number */}
                        <span className={`font-mono text-xs mt-1.5 transition-colors duration-300 ${isOpen ? 'text-[#8E6234]' : 'text-gray-400'}`}>
                          0{idx + 1}
                        </span>
                        
                        {/* Title */}
                        <span
                          className={`font-display text-xl font-normal tracking-[-0.01em] transition-colors duration-300 md:text-2xl ${
                            isOpen
                              ? 'text-[#0B0F17]'
                              : 'text-[#0B0F17]/80 group-hover:text-[#8E6234]'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      {/* Toggle Icon */}
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-300 mt-1 ${isOpen ? 'text-[#8E6234]' : 'text-[#0B0F17]/60 group-hover:text-[#8E6234]'}`}>
                        {isOpen ? (
                          <Minus className="h-4 w-4 stroke-[1.6]" />
                        ) : (
                          <Plus className="h-4 w-4 stroke-[1.6]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-7 pl-[2.5rem] pr-8 text-sm leading-relaxed text-[#5A606D] md:text-[15px]">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={() => smoothScrollTo('#work')}
                className="group inline-flex items-center gap-2.5 border-b border-[#0B0F17] pb-1.5 text-sm font-medium text-[#0B0F17] transition-colors duration-300 hover:border-[#8E6234] hover:text-[#8E6234] cursor-pointer"
              >
                <span>See our work in action</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right SVG Image with Canvas Background */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center lg:sticky lg:top-28"
          >
            {/* Canvas Style Wrapper */}
            <div className="relative w-full max-w-[650px] rounded-sm border border-[#E2DFD7] bg-[#F9F8F6] p-6 shadow-sm md:p-10">
              {/* Blueprint/Grid Texture (Optional decorative) */}
              <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}
              />
              
              <img
                src={procesSvg}
                alt="Architectural perspective drafting illustration"
                className="relative z-10 w-full object-contain select-none"
              />
              
              {/* Caption inside canvas */}
              <div className="mt-6 flex items-center justify-between border-t border-[#E2DFD7] pt-4 font-mono text-[10px] uppercase tracking-widest text-[#5A606D]">
                <span>Perspective View</span>
                <span>Abhikarm Studio</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}