import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CarFront,
  Expand,
  IndianRupee,
  Layers,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CANTT_PARKING_PROJECT } from '../data/canttParkingData';

export default function CanttParkingDetailPage({ onOpenContact }) {
  const [activeDrawingId, setActiveDrawingId] = useState(CANTT_PARKING_PROJECT.drawings[2].id);
  const [lightboxImage, setLightboxImage] = useState(null);

  const activeDrawing =
    CANTT_PARKING_PROJECT.drawings.find((d) => d.id === activeDrawingId) ||
    CANTT_PARKING_PROJECT.drawings[0];

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      {/* Top Breadcrumb & Title Header */}
      <section className="mx-auto max-w-[1380px] px-5 pt-28 pb-12 md:px-10 md:pt-36 md:pb-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DFD7] pb-5">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#5A606D] uppercase transition-colors hover:text-[#0B0F17]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Selected Work
          </Link>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
            {CANTT_PARKING_PROJECT.code}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              {CANTT_PARKING_PROJECT.clientAgency} · {CANTT_PARKING_PROJECT.location}
            </p>
            <h1 className="font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.04em] text-[#0B0F17]">
              {CANTT_PARKING_PROJECT.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] leading-relaxed text-[#5A606D] md:text-base">
              {CANTT_PARKING_PROJECT.subtitle}
            </p>
          </div>
        </div>

        {/* Hero Architectural Split Plate: Aerial Context + Proposed Site Plan */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: CANTT_PARKING_PROJECT.siteSurroundingsImage,
                title: 'Site & Surroundings — Sadar Bazaar, Cantt Board Lucknow',
              })
            }
            className="group relative overflow-hidden border border-[#E2DFD7] bg-[#0B0F17] text-left lg:col-span-7"
          >
            <img
              src={CANTT_PARKING_PROJECT.siteSurroundingsImage}
              alt="Aerial site surroundings at Sadar Bazaar, Lucknow Cantonment"
              className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:h-[380px] lg:h-[460px]"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 border border-white/25 bg-[#0B0F17]/80 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-colors group-hover:bg-[#B4834E]">
              <Expand className="h-3.5 w-3.5" />
              Aerial Context Map
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: CANTT_PARKING_PROJECT.heroImage,
                title: 'Proposed Site & Clockwise Circulation Plan (1,595.78 Sqm.)',
              })
            }
            className="group relative overflow-hidden border border-[#E2DFD7] bg-white p-3 text-left lg:col-span-5"
          >
            <img
              src={CANTT_PARKING_PROJECT.heroImage}
              alt="Proposed site layout plan for Sadar Cantt Robotic Car Parking"
              className="h-[260px] w-full object-contain transition-transform duration-700 group-hover:scale-[1.02] sm:h-[360px] lg:h-[436px]"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-[#0B0F17]/85 px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] text-white uppercase transition-colors group-hover:bg-[#B4834E]">
              <Expand className="h-3.5 w-3.5" />
              Inspect Site Plan
            </span>
          </button>
        </div>

        {/* Architectural Specification Strip */}
        <div className="mt-6 grid grid-cols-2 border border-[#E2DFD7] bg-white sm:grid-cols-3 lg:grid-cols-6">
          {CANTT_PARKING_PROJECT.keyMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 ${idx !== CANTT_PARKING_PROJECT.keyMetrics.length - 1 ? 'border-b border-[#E2DFD7] sm:border-r lg:border-b-0' : ''}`}
            >
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                {metric.label}
              </p>
              <p className="mt-2 font-display text-[17px] leading-snug font-medium text-[#0B0F17]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Concept, Massing & Area Schedule */}
      <section className="border-t border-[#E2DFD7] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                01 / Urban Strategy & Circulation
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Vertical Robotics Above Civic Retail
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#383D47] md:text-base">
                {CANTT_PARKING_PROJECT.projectConcept.overview}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#5A606D]">
                {CANTT_PARKING_PROJECT.projectConcept.circulationAndMassing}
              </p>

              <div className="mt-6 border border-[#E2DFD7] bg-[#F7F6F2] p-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Site Evaluation & Surroundings
                </div>
                <ul className="space-y-2.5 text-sm text-[#383D47]">
                  {CANTT_PARKING_PROJECT.projectConcept.surroundings.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B4834E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Area & Parking Capacity Schedule */}
            <div className="lg:col-span-7">
              <div className="border border-[#E2DFD7] bg-[#F7F6F2] p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DFD7] pb-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                    <Building2 className="h-3.5 w-3.5" />
                    Area Statement & Automated Stack Schedule
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#0B0F17] uppercase">
                    Total Built-up: 2,098.90 Sqm. · 100 Cars
                  </span>
                </div>

                <div className="space-y-4">
                  {CANTT_PARKING_PROJECT.areaAndParkingSchedule.map((row) => (
                    <div
                      key={row.level}
                      className="grid gap-3 border border-[#E2DFD7] bg-white p-5 sm:grid-cols-12 sm:items-center"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-display text-lg font-medium text-[#0B0F17]">
                          {row.level}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#8E6234] uppercase">
                          Height: {row.floorHeight}
                        </p>
                      </div>
                      <div className="sm:col-span-3">
                        <span className="block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                          Floor Area
                        </span>
                        <span className="font-display text-lg font-medium text-[#0B0F17]">
                          {row.builtUpArea}
                        </span>
                      </div>
                      <div className="sm:col-span-5">
                        <span className="block font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                          Allocation
                        </span>
                        <span className="text-sm leading-snug text-[#383D47]">
                          {row.capacityOrUse}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {['Level 01 · 25 Cars', 'Level 02 · 25 Cars', 'Level 03 · 25 Cars', 'Level 04 · 25 Cars'].map(
                    (lvl) => (
                      <div
                        key={lvl}
                        className="flex items-center gap-2 border border-[#E2DFD7] bg-white px-3.5 py-2.5 font-mono text-[11px] text-[#0B0F17] uppercase"
                      >
                        <CarFront className="h-3.5 w-3.5 text-[#B4834E]" />
                        <span>{lvl}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Drawings, Stacking Plans & Schematic Section Viewer */}
      <section className="border-t border-[#E2DFD7] bg-[#F7F6F2] py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                02 / Architectural Drawings & CAD Documentation
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Survey, Floor Plans & Schematic Section
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Architectural drawings">
              {CANTT_PARKING_PROJECT.drawings.map((drawing) => {
                const active = drawing.id === activeDrawing.id;
                return (
                  <button
                    key={drawing.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDrawingId(drawing.id)}
                    className={`border px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? 'border-[#0B0F17] bg-[#0B0F17] text-white'
                        : 'border-[#D8D6D1] bg-white text-[#5A606D] hover:border-[#0B0F17] hover:text-[#0B0F17]'
                    }`}
                  >
                    {drawing.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDrawing.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="border border-[#E2DFD7] bg-white p-5 md:p-8"
            >
              <div className="mb-5 flex flex-col justify-between gap-4 border-b border-[#E2DFD7] pb-5 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                    {activeDrawing.tabLabel}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.025em] text-[#0B0F17]">
                    {activeDrawing.title}
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-[#5A606D]">
                  {activeDrawing.caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: activeDrawing.image,
                    title: activeDrawing.title,
                  })
                }
                className="group relative block w-full border border-[#E2DFD7] bg-[#F7F6F2] p-3 text-left"
              >
                <div className="relative overflow-hidden bg-white">
                  <img
                    src={activeDrawing.image}
                    alt={activeDrawing.title}
                    className="mx-auto max-h-[560px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-[#0B0F17]/85 px-4 py-2 font-mono text-[10px] tracking-[0.15em] text-white uppercase transition-colors group-hover:bg-[#B4834E]">
                    <Expand className="h-3.5 w-3.5" />
                    Inspect Full-Scale Drawing
                  </span>
                </div>
              </button>

              {/* Compact Drawing Selector Strip */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {CANTT_PARKING_PROJECT.drawings.map((sheet) => {
                  const selected = sheet.id === activeDrawing.id;
                  return (
                    <button
                      key={sheet.id}
                      type="button"
                      onClick={() => setActiveDrawingId(sheet.id)}
                      className={`border p-2 text-left transition-colors ${
                        selected
                          ? 'border-[#B4834E] bg-[#F7F6F2]'
                          : 'border-[#E2DFD7] bg-white hover:border-[#0B0F17]'
                      }`}
                    >
                      <img
                        src={sheet.image}
                        alt={sheet.tabLabel}
                        className="aspect-[4/3] w-full bg-white object-contain"
                      />
                      <p className="mt-2 truncate font-mono text-[10px] tracking-[0.1em] text-[#0B0F17] uppercase">
                        {sheet.tabLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Building Provisions & Security / Energy Infrastructure */}
      <section className="border-t border-[#E2DFD7] bg-[#0B0F17] py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#B4834E] uppercase">
                03 / Engineering & MEP Provisions
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Smart Systems, Security & Solar Microgrid
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              Engineered for continuous commercial footfall with redundant backup power, automated
              guidance, EV readiness, and on-grid solar generation.
            </p>
          </div>

          <div className="grid gap-px bg-white/10 lg:grid-cols-3">
            {CANTT_PARKING_PROJECT.provisions.map((block) => (
              <div key={block.number} className="bg-[#0B0F17] p-7 md:p-9">
                <span className="font-mono text-2xl font-medium text-[#B4834E]">
                  {block.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-white">
                  {block.category}
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-white/70">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B4834E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preliminary Cost Estimate Summary */}
      <section className="border-t border-[#E2DFD7] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                04 / Financial Outlay
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Preliminary Cost Estimate Breakdown
              </h2>
            </div>
            <div className="border border-[#B4834E] bg-[#F7F6F2] px-5 py-3">
              <span className="block font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                Grand Total Outlay
              </span>
              <span className="mt-0.5 flex items-center gap-1 font-display text-2xl font-medium text-[#0B0F17]">
                <IndianRupee className="h-5 w-5 text-[#8E6234]" />
                {CANTT_PARKING_PROJECT.costEstimate.grandTotal.replace('₹', '')}
              </span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CANTT_PARKING_PROJECT.costEstimate.highlights.map((row) => (
              <div
                key={row.head}
                className="flex flex-col justify-between border border-[#E2DFD7] bg-[#F7F6F2] p-6"
              >
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  Cost Component
                </div>
                <h3 className="mt-3 font-display text-lg font-medium text-[#0B0F17]">
                  {row.head}
                </h3>
                <p className="mt-4 font-mono text-lg font-medium text-[#0B0F17]">{row.amount}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 border-l-2 border-[#B4834E] pl-4 text-sm leading-relaxed text-[#5A606D]">
            <strong className="font-medium text-[#0B0F17]">
              {CANTT_PARKING_PROJECT.costEstimate.note}:{' '}
            </strong>
            {CANTT_PARKING_PROJECT.costEstimate.statutorySummary}
          </p>

          {/* Bottom Commission Action */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#E2DFD7] bg-[#F7F6F2] p-7 md:flex-row md:items-center md:p-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                Public Infrastructure & Automated Mobility
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#0B0F17]">
                Planning a smart parking or mixed-use urban infrastructure facility?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 border border-[#D8D6D1] bg-white px-5 py-3 font-mono text-[11px] tracking-[0.15em] text-[#0B0F17] uppercase transition-colors hover:border-[#0B0F17]"
              >
                Explore All Work
              </Link>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 bg-[#0B0F17] px-6 py-3 font-mono text-[11px] tracking-[0.15em] text-white uppercase transition-colors hover:bg-[#B4834E]"
              >
                Discuss a Project
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Scale CAD Plate Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070A10]/90 p-4 backdrop-blur-sm md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-6xl border border-white/15 bg-[#0B0F17] p-3 md:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <p className="font-mono text-[11px] tracking-[0.14em] text-white/85 uppercase">
                  {lightboxImage.title}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/20 text-white transition-colors hover:bg-[#B4834E]"
                  aria-label="Close drawing preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex max-h-[78vh] items-center justify-center overflow-auto bg-white">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  className="max-h-[76vh] w-auto object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
