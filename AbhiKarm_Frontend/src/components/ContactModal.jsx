import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';

export default function ContactModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#0B0F17]/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-xl bg-[#F7F6F2] p-7 text-[#0B0F17] shadow-2xl md:p-10"
          >
            <button
              type="button"
              aria-label="Close consultation modal"
              onClick={onClose}
              className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2DFD7] hover:bg-[#0B0F17] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center py-12 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B0F17] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-3xl">Request received</h3>
                <p className="mt-2 text-sm text-[#5A606D]">
                  Our architectural team will connect with you shortly.
                </p>
              </div>
            ) : (
              <>
                <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
                  Consultation
                </span>
                <h3 className="mt-2 font-display text-3xl tracking-[-0.015em]">
                  Start a project
                </h3>
                <p className="mt-2 text-sm text-[#5A606D]">
                  Share brief details about your site or space.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="w-full border border-[#D8D4CA] bg-white px-4 py-3 text-sm outline-none focus:border-[#0B0F17]"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      className="w-full border border-[#D8D4CA] bg-white px-4 py-3 text-sm outline-none focus:border-[#0B0F17]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      className="w-full border border-[#D8D4CA] bg-white px-4 py-3 text-sm outline-none focus:border-[#0B0F17]"
                    />
                  </div>
                  <div>
                    <select
                      defaultValue="Architecture"
                      className="w-full border border-[#D8D4CA] bg-white px-4 py-3 text-sm outline-none focus:border-[#0B0F17]"
                    >
                      <option value="Architecture">Residential / Commercial Architecture</option>
                      <option value="Interiors">Interior Design</option>
                      <option value="Vastu">Vastu &amp; Master Planning</option>
                      <option value="Turnkey">Turnkey Execution</option>
                    </select>
                  </div>
                  <div>
                    <textarea
                      rows="3"
                      placeholder="Plot location, approximate area, or timeline..."
                      className="w-full border border-[#D8D4CA] bg-white px-4 py-3 text-sm outline-none focus:border-[#0B0F17]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#0B0F17] py-3.5 font-mono text-xs tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#B4834E] cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
