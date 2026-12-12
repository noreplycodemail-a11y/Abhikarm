import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Expand,
  Flame,
  Landmark,
  MapPin,
  Shield,
  SunMedium,
  X,
} from 'lucide-react';
import { WAR_MUSEUM_PROJECT } from '../data/warMuseumData';

export default function WarMuseumDetailPage({ onOpenContact }) {
  const [activeSpaceId, setActiveSpaceId] = useState(WAR_MUSEUM_PROJECT.architecturalSpaces[0].id);
  const [activeCurationId, setActiveCurationId] = useState(WAR_MUSEUM_PROJECT.curatorialProgram[0].id);
  const [lightboxImage, setLightboxImage] = useState(null);

  const activeSpace =
    WAR_MUSEUM_PROJECT.architecturalSpaces.find((s) => s.id === activeSpaceId) ||
    WAR_MUSEUM_PROJECT.architecturalSpaces[0];
  const activeCuration =
    WAR_MUSEUM_PROJECT.curatorialProgram.find((c) => c.id === activeCurationId) ||
    WAR_MUSEUM_PROJECT.curatorialProgram[0];

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      {/* Header & Aerial Hero Render */}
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
            {WAR_MUSEUM_PROJECT.code}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[0.98] font-medium tracking-[-0.04em] text-[#0B0F17]">
              {WAR_MUSEUM_PROJECT.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] leading-relaxed text-[#5A606D] md:text-base">
              {WAR_MUSEUM_PROJECT.subtitle}
            </p>
          </div>
        </div>

        <div className="group relative mt-10 overflow-hidden border border-[#E2DFD7] bg-[#0B0F17]">
          <img
            src={WAR_MUSEUM_PROJECT.heroImage}
            alt="Aerial view of Proposed War Museum ring galleries and central courtyard in Lucknow"
            className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015] sm:h-[420px] lg:h-[560px]"
          />
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: WAR_MUSEUM_PROJECT.heroImage,
                title: 'Proposed War Museum, Lucknow — Aerial View & Skylit Ring Galleries',
              })
            }
            className="absolute right-5 bottom-5 inline-flex items-center gap-2 border border-white/25 bg-[#0B0F17]/80 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-colors hover:bg-[#B4834E]"
          >
            <Expand className="h-3.5 w-3.5" />
            View Full Plate
          </button>
        </div>

        {/* Spec Strip */}
        <div className="mt-6 grid grid-cols-2 border border-[#E2DFD7] bg-white sm:grid-cols-3 lg:grid-cols-6">
          {WAR_MUSEUM_PROJECT.keyMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 ${idx !== WAR_MUSEUM_PROJECT.keyMetrics.length - 1 ? 'border-b border-[#E2DFD7] sm:border-r lg:border-b-0' : ''}`}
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

      {/* Vision, Objectives & Geographic Context */}
      <section className="border-t border-[#E2DFD7] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                01 / Vision & Cultural Mandate
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Commemorating India’s Military Heritage
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#383D47] md:text-base">
                {WAR_MUSEUM_PROJECT.visionAndObjectives.vision}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {WAR_MUSEUM_PROJECT.visionAndObjectives.objectives.map((obj) => (
                  <div key={obj.title} className="border border-[#E2DFD7] bg-[#F7F6F2] p-4">
                    <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#8E6234] uppercase">
                      {obj.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5A606D]">{obj.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: WAR_MUSEUM_PROJECT.secondaryBanner,
                    title: 'Entrance Axial Promenade & Central Water Basin',
                  })
                }
                className="group relative overflow-hidden border border-[#E2DFD7] bg-[#0B0F17] text-left"
              >
                <img
                  src={WAR_MUSEUM_PROJECT.secondaryBanner}
                  alt="War Museum axial entrance promenade"
                  className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:h-[310px]"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#0B0F17]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
                  <Expand className="h-3 w-3" />
                  Enlarge Vista
                </span>
              </button>

              <div className="grid gap-4 border border-[#E2DFD7] bg-[#F7F6F2] p-6 sm:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                    <MapPin className="h-3.5 w-3.5" />
                    Site & Soil Context
                  </div>
                  <p className="text-xs leading-relaxed text-[#5A606D]">
                    {WAR_MUSEUM_PROJECT.siteAndClimate.geography}
                  </p>
                </div>
                <div>
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                    <SunMedium className="h-3.5 w-3.5" />
                    Lucknow Climate Study
                  </div>
                  <div className="space-y-2">
                    {WAR_MUSEUM_PROJECT.siteAndClimate.climate.map((c) => (
                      <p key={c.season} className="text-xs leading-snug text-[#5A606D]">
                        <strong className="font-medium text-[#0B0F17]">{c.season}:</strong>{' '}
                        {c.detail}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Building Concept — Pancha Mahabhuta (5 Elements) */}
      <section className="border-t border-[#E2DFD7] bg-[#0B0F17] py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#B4834E] uppercase">
                02 / Architectural Concept — Pancha Mahabhuta
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Five Elements Shaping Fluid Museum Wings
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              Envisioning the museum itself as an artifact—composed through Indian architectural
              terraces, courtyards, and pavilions around five symbolic wings.
            </p>
          </div>

          <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-5">
            {WAR_MUSEUM_PROJECT.fiveElements.map((item) => (
              <div key={item.element} className="flex flex-col justify-between bg-[#0B0F17] p-6 md:p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-medium text-[#B4834E]">
                      Z{item.number}
                    </span>
                    <Flame className="h-4 w-4 text-[#B4834E]/80" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-medium text-white">
                    {item.element}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#B4834E] uppercase">
                    {item.branch}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Plan & 26 Numbered Campus Zones */}
      <section className="border-t border-[#E2DFD7] bg-[#F7F6F2] py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                03 / 31.135-Acre Campus Master Plan
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Proposed Site Plan & 26 Zoning Precincts
              </h2>
            </div>
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#5A606D] uppercase">
              Site Area: 1,26,000 Sqm.
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: WAR_MUSEUM_PROJECT.masterPlanImage,
                    title: 'Proposed Site Plan — 26 Programmed Zones (1,26,000 Sqm.)',
                  })
                }
                className="group relative block w-full border border-[#E2DFD7] bg-white p-3 text-left"
              >
                <div className="relative overflow-hidden bg-[#F7F6F2]">
                  <img
                    src={WAR_MUSEUM_PROJECT.masterPlanImage}
                    alt="Proposed War Museum 31.135-acre Master Plan with numbered zones 1 to 26"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-[#0B0F17]/85 px-4 py-2 font-mono text-[10px] tracking-[0.15em] text-white uppercase transition-colors group-hover:bg-[#B4834E]">
                    <Expand className="h-3.5 w-3.5" />
                    Inspect Master Plan
                  </span>
                </div>
              </button>
            </div>

            <div className="border border-[#E2DFD7] bg-white p-6 lg:col-span-4">
              <div className="mb-4 flex items-center gap-2 border-b border-[#E2DFD7] pb-3 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                <Compass className="h-3.5 w-3.5" />
                Site Legend (Zones 01 – 26)
              </div>
              <div className="grid grid-cols-1 gap-1.5 text-xs text-[#383D47] sm:grid-cols-2 lg:grid-cols-1">
                {WAR_MUSEUM_PROJECT.masterPlanZones.map((zone) => (
                  <p key={zone} className="leading-relaxed">
                    {zone}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Spaces & Visualizations Explorer */}
      <section className="border-t border-[#E2DFD7] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                04 / Architectural Visualizations
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Galleries, Courtyards & Civic Grounds
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Architectural spaces">
              {WAR_MUSEUM_PROJECT.architecturalSpaces.map((space) => {
                const active = space.id === activeSpace.id;
                return (
                  <button
                    key={space.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSpaceId(space.id)}
                    className={`border px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? 'border-[#B4834E] bg-[#B4834E] text-white'
                        : 'border-[#D8D6D1] bg-[#F7F6F2] text-[#5A606D] hover:border-[#0B0F17] hover:text-[#0B0F17]'
                    }`}
                  >
                    {space.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpace.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="border border-[#E2DFD7] bg-[#F7F6F2] p-5 md:p-8"
            >
              <div className="mb-5 flex flex-col justify-between gap-4 border-b border-[#E2DFD7] pb-5 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                    {activeSpace.tabLabel}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.025em] text-[#0B0F17]">
                    {activeSpace.title}
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-[#5A606D]">
                  {activeSpace.caption}
                </p>
              </div>

              {activeSpace.images ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {activeSpace.images.map((imgSrc, i) => (
                    <button
                      key={imgSrc}
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: imgSrc,
                          title: `${activeSpace.title} — View 0${i + 1}`,
                        })
                      }
                      className="group relative overflow-hidden border border-[#E2DFD7] bg-[#0B0F17] text-left"
                    >
                      <img
                        src={imgSrc}
                        alt={`${activeSpace.title} view ${i + 1}`}
                        className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 bottom-3 bg-[#0B0F17]/80 p-2 text-white">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: activeSpace.image,
                      title: activeSpace.title,
                    })
                  }
                  className="group relative block w-full overflow-hidden border border-[#E2DFD7] bg-[#0B0F17] text-left"
                >
                  <img
                    src={activeSpace.image}
                    alt={activeSpace.title}
                    className="max-h-[540px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-[#0B0F17]/85 px-4 py-2 font-mono text-[10px] tracking-[0.15em] text-white uppercase transition-colors group-hover:bg-[#B4834E]">
                    <Expand className="h-3.5 w-3.5" />
                    Enlarge Render
                  </span>
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Curatorial Program & Museum Exhibits */}
      <section className="border-t border-[#E2DFD7] bg-[#F7F6F2] py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                05 / Exhibition Curation & Program
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Museum Displays, Archives & Memorial Precincts
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Museum curation">
              {WAR_MUSEUM_PROJECT.curatorialProgram.map((prog) => {
                const active = prog.id === activeCuration.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCurationId(prog.id)}
                    className={`border px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? 'border-[#0B0F17] bg-[#0B0F17] text-white'
                        : 'border-[#D8D6D1] bg-white text-[#5A606D] hover:border-[#0B0F17] hover:text-[#0B0F17]'
                    }`}
                  >
                    {prog.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCuration.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 border border-[#E2DFD7] bg-white p-6 md:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                  <Landmark className="h-3.5 w-3.5" />
                  {activeCuration.tabLabel}
                </div>
                <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[#0B0F17] md:text-3xl">
                  {activeCuration.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A606D]">
                  {activeCuration.summary}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {activeCuration.highlights.map((hl) => (
                  <div key={hl} className="flex items-start gap-3 border border-[#E2DFD7] bg-[#F7F6F2] p-4">
                    <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6234]" />
                    <p className="text-sm leading-relaxed text-[#383D47]">{hl}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Commission Action */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#E2DFD7] bg-white p-7 md:flex-row md:items-center md:p-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E6234] uppercase">
                Cultural Campuses & Civic Memorials
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-[#0B0F17]">
                Envisioning a civic museum, cultural park, or public institution?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 border border-[#D8D6D1] bg-[#F7F6F2] px-5 py-3 font-mono text-[11px] tracking-[0.15em] text-[#0B0F17] uppercase transition-colors hover:border-[#0B0F17]"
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

      {/* Lightbox Modal */}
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
              <div className="flex max-h-[78vh] items-center justify-center overflow-auto bg-[#0B0F17]">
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
