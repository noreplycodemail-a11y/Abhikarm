import {
  CarFront,
  IndianRupee,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import { RevealBlock } from '../components/ArchitecturalMotion';
import { CANTT_PARKING_PROJECT } from '../data/canttParkingData';
import { CATEGORY_HEADER_BANNERS } from '../data/categoryHeaders';

export default function CanttParkingDetailPage() {

  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={CATEGORY_HEADER_BANNERS['Government Projects'].image}
        imagePositionClass={CATEGORY_HEADER_BANNERS['Government Projects'].positionClass}
        imageAlt="Government and civic architectural banner"
        projectCredit={CANTT_PARKING_PROJECT.code}
        backTo="/work"
        backLabel="Back to Selected Work"
        eyebrow={`${CANTT_PARKING_PROJECT.clientAgency} · ${CANTT_PARKING_PROJECT.location}`}
        title={CANTT_PARKING_PROJECT.title}
        description={CANTT_PARKING_PROJECT.subtitle}
      />

      {/* Architectural Spec Strip */}
      <section className="mx-auto max-w-[1380px] px-5 pt-10 pb-12 md:px-10 md:pt-12 md:pb-14">
        <RevealBlock className="grid grid-cols-2 border border-[#E2DFD7] bg-white sm:grid-cols-3 lg:grid-cols-6">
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
        </RevealBlock>
      </section>

      {/* Area & Parking Capacity Schedule */}
      <section className="border-t border-[#E2DFD7] bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                01 / Area Statement & Stack Schedule
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Vertical Robotics Above Civic Retail
              </h2>
            </div>
            <span className="font-mono text-[11px] font-medium text-[#0B0F17] uppercase">
              Total Built-up: 2,098.90 Sqm. · 100 Cars
            </span>
          </div>

          <div className="border border-[#E2DFD7] bg-[#F7F6F2] p-6 md:p-8">
            <div className="mb-5 overflow-hidden border border-[#E2DFD7] bg-white">
              <img
                src={CANTT_PARKING_PROJECT.heroImage}
                alt="Proposed multilevel parking site plan"
                className="h-[220px] w-full object-cover md:h-[320px]"
              />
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
      </section>

      {/* Building Provisions & Security / Energy Infrastructure */}
      <section className="border-t border-[#E2DFD7] bg-[#0B0F17] py-12 text-white md:py-16">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-8">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#B4834E] uppercase">
              02 / Engineering & MEP Provisions
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
              Smart Systems, Security & Solar Microgrid
            </h2>
          </div>

          <div className="grid gap-px bg-white/10 lg:grid-cols-3">
            {CANTT_PARKING_PROJECT.provisions.map((block) => (
              <div key={block.number} className="bg-[#0B0F17] p-7">
                <span className="font-mono text-2xl font-medium text-[#B4834E]">
                  {block.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-white">
                  {block.category}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/70">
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
      <section className="border-t border-[#E2DFD7] bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8E6234] uppercase">
                03 / Financial Outlay
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] md:text-4xl">
                Preliminary Cost Estimate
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
                className="flex flex-col justify-between border border-[#E2DFD7] bg-[#F7F6F2] p-5"
              >
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  Cost Component
                </div>
                <h3 className="mt-2 font-display text-lg font-medium text-[#0B0F17]">
                  {row.head}
                </h3>
                <p className="mt-3 font-mono text-lg font-medium text-[#0B0F17]">{row.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
