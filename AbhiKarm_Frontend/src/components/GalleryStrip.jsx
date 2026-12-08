import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { GALLERY_STRIP } from '../data/studioData';

export default function GalleryStrip() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="overflow-hidden bg-[#0B0F17] py-20 text-[#F7F6F2] md:py-28">
      <div className="mx-auto mb-12 max-w-[1380px] px-5 md:mb-16 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#E6C59C]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Visual Archive</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-white">
              The work in frames
            </h2>
          </div>
          <span className="font-mono text-xs tracking-[0.1em] uppercase text-white/50">
            Hover to pause · Click to expand
          </span>
        </div>
      </div>

      {/* Staggered Infinite Picture Strip (inspired by aed.co.in .strip) */}
      <div className="marquee-wrapper relative w-full overflow-hidden">
        <div className="animate-marquee-slow gap-5 px-3">
          {[...GALLERY_STRIP, ...GALLERY_STRIP].map((item, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelected(item)}
                data-cursor="ZOOM"
                className={`group flex-none text-left cursor-pointer focus:outline-none ${
                  isEven ? 'mt-8 md:mt-16 w-[250px] md:w-[360px]' : 'w-[240px] md:w-[320px]'
                }`}
              >
                <div
                  className={`w-full overflow-hidden bg-white/5 ${
                    isEven ? 'aspect-[4/3]' : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 block font-mono text-[11px] tracking-[0.06em] text-white/60 transition-colors group-hover:text-[#E6C59C]">
                  {item.caption}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B0F17]/90 p-5 backdrop-blur-md"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[88vh] max-w-4xl w-full"
                >
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setSelected(null)}
                    className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0B0F17] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <img
                    src={selected.image}
                    alt={selected.caption}
                    className="max-h-[78vh] w-full object-contain"
                  />
                  <p className="mt-3 font-mono text-xs tracking-[0.1em] uppercase text-white/75">
                    {selected.caption}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
