import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import { CurtainPlate, RevealBlock } from '../components/ArchitecturalMotion';
import { GALLERY_PAGE_ITEMS } from '../data/studioData';
import galleryHeroImg from '../assets/residential/HARDOI RESIDENCE/DVJ_9558 - Copy.webp';

function getGallerySpanClass(idx) {
  if (idx === 24 || idx === 27 || idx === 30) return 'sm:col-span-2 lg:col-span-2';
  if (idx === 28) return 'lg:col-span-2';
  if (idx >= 24) return '';
  const cycleIdx = idx % 8;
  if (cycleIdx === 0 || cycleIdx === 5) return 'sm:col-span-2 lg:col-span-2';
  if (cycleIdx === 7) return 'lg:col-span-2';
  if (cycleIdx === 2) return 'lg:row-span-2';
  return '';
}

function GalleryPage({ onOpenContact }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const totalImages = GALLERY_PAGE_ITEMS.length;
  const activeItem = lightboxIndex !== null ? GALLERY_PAGE_ITEMS[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % totalImages));
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + totalImages) % totalImages));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, totalImages]);

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={galleryHeroImg}
        imageAlt="Double-height dome chandelier atrium at Hardoi Residence"
        projectCredit="Hardoi Residence Atrium · Uttar Pradesh"
        breadcrumb="Gallery"
        eyebrow="Visual Journal"
        title="Details that make"
        accentTitle="a place memorable."
        description="A closer look at material, light, craft, and architectural spaces across our built and ongoing work."
      />

      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">
        <div className="grid auto-rows-[280px] gap-4 sm:auto-rows-[320px] sm:grid-cols-2 lg:auto-rows-[360px] lg:grid-cols-3">
          {GALLERY_PAGE_ITEMS.map((item, idx) => (
            <CurtainPlate
              key={`${item.caption}-${idx}`}
              delay={(idx % 3) * 0.06}
              className={`group relative overflow-hidden bg-[#D8D6D1] ${getGallerySpanClass(idx)}`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                data-cursor="ZOOM"
                aria-label={`Open full preview: ${item.caption}`}
                className="relative block h-full w-full text-left cursor-pointer focus:outline-none"
              >
                <figure className="relative h-full w-full">
                  <SmartImage
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#070A10]/80 via-[#070A10]/5 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                  <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 border border-white/25 bg-[#0B0F17]/75 px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-white uppercase opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:border-[#B4834E] group-hover:bg-[#B4834E] group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    <span>View</span>
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 text-sm leading-relaxed text-white md:p-6">
                    {item.caption}
                  </figcaption>
                </figure>
              </button>
            </CurtainPlate>
          ))}
        </div>

        <RevealBlock className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#D8D6D1] pt-8">
          <p className="max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
            Looking for a design partner who cares about the details? Tell us what you have in mind.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-[#0B0F17] px-5 py-3 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            Get in touch
          </button>
        </RevealBlock>
      </section>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIndex(null)}
                className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070A10]/92 p-4 backdrop-blur-md md:p-8"
              >
                <motion.div
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-h-[92vh] w-full max-w-6xl border border-white/15 bg-[#0B0F17] p-3 md:p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.14em] text-white/95 uppercase">
                        {activeItem.caption}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#E6C59C]">
                        {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                        {String(totalImages).padStart(2, '0')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex - 1 + totalImages) % totalImages)
                        }
                        className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] cursor-pointer"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex((lightboxIndex + 1) % totalImages)}
                        className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] cursor-pointer"
                        aria-label="Next image"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(null)}
                        className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] cursor-pointer"
                        aria-label="Close image preview"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex max-h-[76vh] items-center justify-center overflow-hidden bg-[#070A10]">
                    <img
                      src={activeItem.image}
                      alt={activeItem.caption}
                      className="max-h-[74vh] w-auto object-contain"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </main>
  );
}

export default GalleryPage;
