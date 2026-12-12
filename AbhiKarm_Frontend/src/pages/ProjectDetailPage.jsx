import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Compass, Expand, Layers, MapPin, SunMedium, X } from 'lucide-react';
import { CSJM_PROJECT } from '../data/csjmProjectData';

export default function ProjectDetailPage({ onOpenContact }) {
  const [activeProposalId, setActiveProposalId] = useState(CSJM_PROJECT.proposals[0].id);
  const [activeFacadeId, setActiveFacadeId] = useState(CSJM_PROJECT.facadeOptions[0].id);
  const [lightboxImage, setLightboxImage] = useState(null);

  const activeProposal =
    CSJM_PROJECT.proposals.find((p) => p.id === activeProposalId) || CSJM_PROJECT.proposals[0];
  const activeFacade =
    CSJM_PROJECT.facadeOptions.find((f) => f.id === activeFacadeId) || CSJM_PROJECT.facadeOptions[0];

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
            {CSJM_PROJECT.code}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[0.98] font-medium tracking-[-0.04em] text-[#0B0F17]">
              {CSJM_PROJECT.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] leading-relaxed text-[#5A606D] md:text-base">
              {CSJM_PROJECT.subtitle}
            </p>
          </div>
        </div>

        {/* Hero Elevation Render */}
        <div className="group relative mt-10 overflow-hidden border border-[#E2DFD7] bg-[#0B0F17]">
          <img
            src={CSJM_PROJECT.heroImage}
            alt="Proposed Community Centre facade elevation at CSJM University, Kanpur"
            className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015] sm:h-[420px] lg:h-[560px]"
          />
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: CSJM_PROJECT.heroImage,
                title: 'Proposed Community Centre — Front Elevation & Fountain Forecourt',
              })
            }
            className="absolute right-5 bottom-5 inline-flex items-center gap-2 border border-white/25 bg-[#0B0F17]/80 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-colors hover:bg-[#B4834E]"
          >
            <Expand className="h-3.5 w-3.5" />
            View Full Plate
          </button>
        </div>

        {/* Architectural Specification Strip */}
        <div className="mt-6 grid grid-cols-2 border border-[#E2DFD7] bg-white sm:grid-cols-3 lg:grid-cols-6">
          {CSJM_PROJECT.keyMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 ${idx !== CSJM_PROJECT.keyMetrics.length - 1 ? 'border-b border-[#E2DFD7] sm:border-r lg:border-b-0' : ''}`}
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

      {/* Site Context, Topography & Climate Analysis */}
      <section className="border-t border-[#E2DFD7] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                01 / Site, Location & Climate
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Campus Context & Environmental Study
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5A606D]">
              Situated in Kanpur Nagar on the southern bank of the River Ganga, integrated seamlessly
              with university circulation arteries and neighboring public nodes.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Existing Site CAD Plan */}
            <div className="lg:col-span-7">
              <div className="border border-[#E2DFD7] bg-[#F7F6F2] p-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: CSJM_PROJECT.sitePlanImage,
                      title: 'Existing Site Plan — CSJM University Campus (3,713.9 Sqm.)',
                    })
                  }
                  className="group relative block w-full overflow-hidden bg-white text-left"
                >
                  <img
                    src={CSJM_PROJECT.sitePlanImage}
                    alt="Existing Site Plan for CSJM University Community Centre"
                    className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-[#0B0F17]/85 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
                    <Expand className="h-3 w-3" />
                    Inspect CAD Plan
                  </span>
                </button>
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3 font-mono text-[10px] tracking-[0.14em] text-[#5A606D] uppercase">
                  <span>Existing Campus Boundary & Roads (7.50 m & 5.0 m)</span>
                  <span>3,713.9 Sqm. Plot</span>
                </div>
              </div>
            </div>

            {/* Context + Climate Details */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="border border-[#E2DFD7] bg-[#F7F6F2] p-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  Location & Topography
                </div>
                <p className="text-sm leading-relaxed text-[#0B0F17]">
                  {CSJM_PROJECT.locationContext.region}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A606D]">
                  {CSJM_PROJECT.locationContext.terrain}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A606D]">
                  {CSJM_PROJECT.locationContext.roadsAndLandmarks}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#E2DFD7] pt-4">
                  {CSJM_PROJECT.locationContext.distances.map((d) => (
                    <div key={d.city}>
                      <span className="block font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                        {d.city}
                      </span>
                      <span className="mt-0.5 block font-display text-base font-medium text-[#0B0F17]">
                        {d.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#E2DFD7] bg-[#F7F6F2] p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                  <SunMedium className="h-3.5 w-3.5" />
                  Subtropical Climate Response
                </div>
                <div className="space-y-4">
                  {CSJM_PROJECT.locationContext.climate.map((item) => (
                    <div key={item.season} className="border-l-2 border-[#B4834E] pl-3.5">
                      <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#0B0F17] uppercase">
                        {item.season}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5A606D]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="border-t border-[#E2DFD7] bg-[#0B0F17] py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#B4834E] uppercase">
                02 / Architectural Framework
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Five Core Design Principles
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              Every spatial and facade proposal is anchored in inclusive access, climate resilience,
              and rapid multi-event adaptability.
            </p>
          </div>

          <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-5">
            {CSJM_PROJECT.designPrinciples.map((principle) => (
              <div key={principle.number} className="flex flex-col justify-between bg-[#0B0F17] p-6 md:p-7">
                <div>
                  <span className="font-mono text-2xl font-medium text-[#B4834E]">
                    {principle.number}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.02em] text-white">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spatial Proposals Comparison (01 / 02 / 04) */}
      <section className="border-t border-[#E2DFD7] bg-[#F7F6F2] py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                03 / Spatial Planning Studies
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Architectural Design Proposals
              </h2>
            </div>

            {/* Interactive Proposal Selector */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Design proposals">
              {CSJM_PROJECT.proposals.map((prop) => {
                const active = prop.id === activeProposal.id;
                return (
                  <button
                    key={prop.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveProposalId(prop.id)}
                    className={`border px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? 'border-[#0B0F17] bg-[#0B0F17] text-white'
                        : 'border-[#D8D6D1] bg-white text-[#5A606D] hover:border-[#0B0F17] hover:text-[#0B0F17]'
                    }`}
                  >
                    {prop.badge}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProposal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="border border-[#E2DFD7] bg-white p-6 md:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                    {activeProposal.badge}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.025em] md:text-3xl">
                    {activeProposal.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A606D] md:text-base">
                    {activeProposal.tagline}
                  </p>

                  {/* Metrics Grid */}
                  <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#E2DFD7] py-5">
                    {activeProposal.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="block font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                          {m.label}
                        </span>
                        <span className="mt-1 block font-display text-base font-medium text-[#0B0F17]">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Program Highlights */}
                  <div className="mt-6">
                    <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                      <Layers className="h-3.5 w-3.5" />
                      Program & Technical Highlights
                    </div>
                    <ul className="space-y-2.5 text-sm text-[#383D47]">
                      {activeProposal.programHighlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B4834E]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Seating / Hall Transformation Matrix */}
                <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                  <div className="border border-[#E2DFD7] bg-[#F7F6F2] p-6">
                    <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                      <Compass className="h-3.5 w-3.5" />
                      Hall Modularity & Seating Capacity
                    </div>
                    <div className="divide-y divide-[#E2DFD7]">
                      {activeProposal.seatingModes.map((mode) => (
                        <div
                          key={mode.mode}
                          className="flex flex-wrap items-center justify-between gap-2 py-3.5 first:pt-0 last:pb-0"
                        >
                          <div>
                            <p className="font-display text-base font-medium text-[#0B0F17]">
                              {mode.mode}
                            </p>
                            <p className="font-mono text-[11px] text-[#5A606D]">
                              {mode.dimensions}
                            </p>
                          </div>
                          <span className="border border-[#B4834E]/40 bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#8E6234] uppercase">
                            {mode.seats}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Proposal Floor Plan Plates */}
                  <div
                    className={`grid gap-4 ${
                      activeProposal.drawings.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                    }`}
                  >
                    {activeProposal.drawings.map((drawing) => (
                      <button
                        key={drawing.title}
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: drawing.image,
                            title: drawing.title,
                          })
                        }
                        className="group border border-[#E2DFD7] bg-[#F7F6F2] p-2.5 text-left transition-colors hover:border-[#0B0F17]"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-white">
                          <img
                            src={drawing.image}
                            alt={drawing.title}
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <span className="absolute right-2 bottom-2 bg-[#0B0F17]/80 p-1.5 text-white opacity-85 transition-opacity group-hover:opacity-100">
                            <Expand className="h-3 w-3" />
                          </span>
                        </div>
                        <p className="mt-2.5 font-display text-sm font-medium text-[#0B0F17]">
                          {drawing.title}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-[#5A606D]">{drawing.caption}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Conceptual Facade Design Options */}
      <section className="border-t border-[#E2DFD7] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                04 / Architectural Language
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Conceptual Façade Explorations
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Facade options">
              {CSJM_PROJECT.facadeOptions.map((option) => {
                const active = option.id === activeFacade.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFacadeId(option.id)}
                    className={`border px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                      active
                        ? 'border-[#B4834E] bg-[#B4834E] text-white'
                        : 'border-[#D8D6D1] bg-[#F7F6F2] text-[#5A606D] hover:border-[#0B0F17] hover:text-[#0B0F17]'
                    }`}
                  >
                    {option.code}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFacade.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E2DFD7] pb-6 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                    {activeFacade.code} // {activeFacade.materiality}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.025em] md:text-3xl">
                    {activeFacade.title}
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-[#5A606D]">
                  {activeFacade.description}
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-12">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: activeFacade.primaryImage,
                      title: `${activeFacade.code}: ${activeFacade.title} — Primary View`,
                    })
                  }
                  className="group relative overflow-hidden border border-[#E2DFD7] bg-[#0B0F17] text-left lg:col-span-7"
                >
                  <img
                    src={activeFacade.primaryImage}
                    alt={`${activeFacade.title} primary facade render`}
                    className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:h-[340px] lg:h-[400px]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#0B0F17]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
                    <Expand className="h-3 w-3" />
                    Enlarge Elevation
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: activeFacade.secondaryImage,
                      title: `${activeFacade.code}: ${activeFacade.title} — Alternate Perspective`,
                    })
                  }
                  className="group relative overflow-hidden border border-[#E2DFD7] bg-[#0B0F17] text-left lg:col-span-5"
                >
                  <img
                    src={activeFacade.secondaryImage}
                    alt={`${activeFacade.title} alternate perspective`}
                    className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:h-[340px] lg:h-[400px]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#0B0F17]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
                    <Expand className="h-3 w-3" />
                    Alternate View
                  </span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Commission Action */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#E2DFD7] bg-[#F7F6F2] p-7 md:flex-row md:items-center md:p-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                Institutional & Campus Architecture
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#0B0F17]">
                Planning a university, civic, or convention facility?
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

      {/* Lightbox Modal for Architectural Drawings & Renders */}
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
                  aria-label="Close plate preview"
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
