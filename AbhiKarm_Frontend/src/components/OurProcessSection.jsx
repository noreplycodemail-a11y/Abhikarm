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
      className="relative border-t border-[#E2DFD7] bg-[#F9F8F6] py-20 text-[#0B0F17] md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        
        {/* Top Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 max-w-4xl md:mb-24"
        >
          {/* Small Label */}
          <div className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
            <span className="h-[1px] w-8 bg-[#8E6234]" />
            How We Work
          </div>

          {/* Main Heading */}
          <h2 className="font-display text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#0B0F17] sm:text-5xl md:text-6xl">
            Designing spaces that inspire.
          </h2>

          {/* Subtext / Intro Paragraph */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5A606D] md:text-lg">
            Our process starts with the first conversation and continues through handover, guided by
            a deep understanding of client goals and site-specific opportunities.
          </p>
        </motion.div>

        {/* Bottom Split: Left Accordion + Right Image */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-20">
          
          {/* Left Accordion + CTA */}
          <div className="w-full">
            <div className="flex flex-col gap-2">
              {PROCESS_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div 
                    key={item.id} 
                    className={`overflow-hidden border border-[#E2DFD7] transition-all duration-300 ${
                      isOpen ? 'bg-white shadow-md' : 'bg-transparent hover:bg-white/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-start justify-between gap-4 p-6 text-left cursor-pointer md:p-8"
                    >
                      <div className="flex items-start gap-5 md:gap-6">
                        {/* Step Number */}
                        <span className={`font-mono text-xs md:text-sm mt-1 transition-colors duration-300 ${isOpen ? 'text-[#8E6234]' : 'text-gray-400 group-hover:text-[#8E6234]'}`}>
                          0{idx + 1}
                        </span>
                        
                        {/* Title */}
                        <span
                          className={`font-display text-xl font-medium tracking-[-0.01em] transition-colors duration-300 md:text-2xl ${
                            isOpen
                              ? 'text-[#0B0F17]'
                              : 'text-[#0B0F17]/70 group-hover:text-[#0B0F17]'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      {/* Toggle Icon */}
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 mt-0.5 ${
                        isOpen 
                          ? 'border-[#8E6234] bg-[#8E6234] text-white' 
                          : 'border-gray-300 text-[#0B0F17]/60 group-hover:border-[#8E6234] group-hover:text-[#8E6234]'
                      }`}>
                        {isOpen ? (
                          <Minus className="h-4 w-4 stroke-[2]" />
                        ) : (
                          <Plus className="h-4 w-4 stroke-[2]" />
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
                          className="overflow-hidden"
                        >
                          <p className="pb-8 pl-[3.25rem] pr-8 text-sm leading-relaxed text-[#5A606D] md:pl-[4rem] md:text-base">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 pl-6 md:pl-8">
              <button
                type="button"
                onClick={() => smoothScrollTo('#work')}
                className="group inline-flex items-center gap-3 text-sm font-medium text-[#0B0F17] transition-colors duration-300 hover:text-[#8E6234] cursor-pointer"
              >
                <span className="border-b border-transparent pb-0.5 group-hover:border-[#8E6234] transition-colors">See our work in action</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0F17] text-white group-hover:bg-[#8E6234] transition-colors">
                   <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Image Area */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center lg:sticky lg:top-28"
          >
            {/* Modern Frame for Image */}
            <div className="relative w-full max-w-[650px] overflow-hidden rounded-md border border-[#E2DFD7] bg-white shadow-xl">
              
              {/* Image Container */}
              <div className="relative p-4 md:p-6 bg-[#F9F8F6]">
                {/* Decorative crosshairs/plus symbols for architectural feel */}
                <div className="absolute top-4 left-4 text-[#0B0F17]/20">+</div>
                <div className="absolute top-4 right-4 text-[#0B0F17]/20">+</div>
                <div className="absolute bottom-4 left-4 text-[#0B0F17]/20">+</div>
                <div className="absolute bottom-4 right-4 text-[#0B0F17]/20">+</div>

                <img
                  src={processPng} // Yahan PNG use kiya hai
                  alt="Architectural process visualization"
                  className="relative z-10 w-full h-auto object-contain select-none"
                />
              </div>
              
              {/* Bottom Bar inside Card */}
              <div className="flex items-center justify-between border-t border-[#E2DFD7] bg-white px-6 py-4 font-mono text-[10px] uppercase tracking-widest text-[#5A606D]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#8E6234] animate-pulse"></span>
                  Perspective View
                </span>
                <span>Abhikarm Studio</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}