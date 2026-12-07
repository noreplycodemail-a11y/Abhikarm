import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

export default function ProjectDrawer({ project, onClose, onInquire }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0B0F17]/70 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] text-[#0B0F17] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2DFD7] bg-[#F7F6F2]/95 px-6 py-4 backdrop-blur-md">
              <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8E6234]">
                {project.index}
              </span>
              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2DFD7] transition-colors hover:bg-[#0B0F17] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 md:p-9">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#ECEAE4]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <h2 className="mt-6 font-display text-2xl md:text-4xl leading-tight tracking-[-0.015em]">
                {project.title}
              </h2>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-[#5A606D]">
                {project.summary}
              </p>

              <div className="mt-7 grid grid-cols-3 border-y border-[#E2DFD7] py-4">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#5A606D]">
                    Location
                  </span>
                  <span className="mt-1 block text-xs md:text-sm font-medium">
                    {project.location}
                  </span>
                </div>
                <div className="border-l border-[#E2DFD7] pl-4">
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#5A606D]">
                    Area
                  </span>
                  <span className="mt-1 block text-xs md:text-sm font-medium tabular-nums">
                    {project.area}
                  </span>
                </div>
                <div className="border-l border-[#E2DFD7] pl-4">
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#5A606D]">
                    Year
                  </span>
                  <span className="mt-1 block text-xs md:text-sm font-medium tabular-nums">
                    {project.year}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#5A606D]">
                    Scope Delivered
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-[#E2DFD7] bg-white px-3.5 py-1.5 text-xs font-medium"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInquire();
                  }}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0B0F17] px-6 py-3.5 font-mono text-xs tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#B4834E] cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
