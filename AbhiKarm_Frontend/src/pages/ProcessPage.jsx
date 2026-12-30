import { Compass, Layers, PenTool, Ruler, CheckCircle2, ClipboardCheck, ArrowUpRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { CurtainPlate, RevealBlock } from '../components/ArchitecturalMotion';
import { STUDIO_INFO } from '../data/studioData';
import sitePlanImg from '../assets/cantt/proposed-site-plan.webp';
import conceptFacadeImg from '../assets/csjm/facade-opt4-main.webp';
import interiorMaterialImg from '../assets/residential/dr.Sandeep tiwari/shortlisted pics/double height drawing room 1.webp';
import workingDrawingImg from '../assets/pdf-projects/ganga-sinchai-cover.webp';
import handoverImg from '../assets/residential/HARDOI RESIDENCE/DVJ_9558 - Copy.webp';
import siteInspectionImg from '../assets/site-inspection.webp';
import servicesHeaderImg from '../assets/headers/services-header.webp';

const PROCESS_PHASES = [
  {
    num: '01',
    phase: 'Stage 01 · Discovery',
    timeline: 'Week 01 – 02',
    title: 'Brief, Site Survey & Vastu',
    description:
      'Every project opens with close listening and grounded site intelligence. We document topography, road approaches, solar path, prevailing winds, and Vastu orientation alongside your spatial goals and target budget.',
    deliverables: ['Topographic & Climate Audit', 'Vastu Orientation Mapping', 'Feasibility & Area Program'],
    icon: Compass,
    image: sitePlanImg,
    imageAlt: 'Site plan and urban feasibility zoning layout',
  },
  {
    num: '02',
    phase: 'Stage 02 · Concept',
    timeline: 'Week 03 – 06',
    title: 'Spatial Zoning & Architectural Massing',
    description:
      'We translate programme requirements into fluid floor plans, volumetric 3D massing options, and passive-cooling facade studies—balancing courtyard daylight, cross-ventilation, and enduring proportions.',
    deliverables: ['2D Spatial Layouts', '3D Massing & Facade Options', 'Sun & Ventilation Studies'],
    icon: PenTool,
    image: conceptFacadeImg,
    imageAlt: 'Architectural concept elevation and facade study',
  },
  {
    num: '03',
    phase: 'Stage 03 · Interior & Materiality',
    timeline: 'Week 07 – 10',
    title: 'Design Development & Tactile Palettes',
    description:
      'Architecture and interiors evolve hand in hand. We curate natural stone, timber joinery, acoustic ceilings, bespoke lighting layers, and landscape thresholds so indoor and outdoor environments read as one cohesive whole.',
    deliverables: ['3D Interior Visualizations', 'Material & Finish Boards', 'Lighting & Joinery Concepts'],
    icon: Layers,
    image: interiorMaterialImg,
    imageAlt: 'Completed double-height residential drawing room interior',
  },
  {
    num: '04',
    phase: 'Stage 04 · Engineering & GFC',
    timeline: 'Week 11 – 16',
    title: 'Working Drawings, MEP & BOQ Tendering',
    description:
      'Our technical studio produces millimeter-accurate Good For Construction (GFC) drawing sets fully coordinated across structural engineering, HVAC, electrical, plumbing, rainwater harvesting, and transparent BOQ packages.',
    deliverables: ['GFC Architectural Sets', 'Structural & MEP Coordination', 'Itemized BOQ & Schedules'],
    icon: Ruler,
    image: workingDrawingImg,
    imageAlt: 'Engineered institutional facade and MEP execution view',
  },
  {
    num: '05',
    phase: 'Stage 05 · Execution',
    timeline: 'Build to Handover',
    title: 'Site Supervision',
    description:
      'We stay deeply engaged on site from excavation through finishing—conducting scheduled structural and quality audits, resolving craftsman details in real time, and delivering a snag-free space on schedule.',
    deliverables: ['Periodic Site Audits', 'Craft & Contractor Quality Control', 'As-Built Documentation'],
    icon: CheckCircle2,
    image: handoverImg,
    imageAlt: 'Finished double-height dome atrium handover quality',
  },
  {
    num: '06',
    phase: 'Stage 06 · Verification',
    timeline: 'Pre-Handover QA',
    title: 'Site Inspection',
    description:
      'Before commissioning and handover, our senior architects conduct thorough multi-point site inspections—verifying structural tolerances, waterproofing, MEP performance, finishes, and strict GFC drawing compliance.',
    deliverables: ['Snag-List Audits', 'MEP & Testing Verification', 'Final Handover Sign-Off'],
    icon: ClipboardCheck,
    image: siteInspectionImg,
    imageAlt: 'Hotel Cheers Royale Bareilly executed building site verification',
  },
];

function ProcessPage({ onOpenContact }) {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={servicesHeaderImg}
        imageAlt="Ganga Sinchai Bhawan architectural elevation by Abhikarm"
        projectCredit="Ganga Sinchai Bhawan · Lucknow"
        breadcrumb="Process"
        eyebrow="Our 6-Stage Process"
        title="From first question"
        accentTitle="to built reality."
        description={STUDIO_INFO.manifesto}
      />

      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">
        {/* 6 Architectural Process Stages */}
        <div className="space-y-6 md:space-y-8">
          {PROCESS_PHASES.map((step, idx) => {
            const Icon = step.icon;
            return (
              <RevealBlock key={step.num} delay={idx * 0.05}>
                <article className="group grid items-center gap-6 border border-[#E2DFD7] bg-white p-5 transition-colors hover:border-[#B4834E]/60 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-9">
                  {/* Text & Deliverables */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-display text-3xl font-medium tracking-[-0.04em] text-[#B4834E] md:text-4xl">
                        {step.num}
                      </span>
                      <span className="h-4 w-px bg-[#D8D6D1]" />
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                        <Icon className="h-3.5 w-3.5" />
                        {step.phase}
                      </span>
                      <span className="ml-auto border border-[#E2DFD7] bg-[#F7F6F2] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#5A606D] uppercase">
                        {step.timeline}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-medium tracking-[-0.025em] text-[#0B0F17] md:text-3xl">
                      {step.title}
                    </h2>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
                      {step.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {step.deliverables.map((item) => (
                        <span
                          key={item}
                          className="border border-[#E2DFD7] bg-[#F7F6F2] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] text-[#0B0F17] uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visual Plate with Architectural Curtain Wipe */}
                  <CurtainPlate delay={0.1} className="lg:col-span-5">
                    <div className="overflow-hidden border border-[#E2DFD7] bg-[#F7F6F2]">
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </CurtainPlate>
                </article>
              </RevealBlock>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <RevealBlock className="mt-12 flex flex-col gap-6 bg-[#0B0F17] p-7 text-white md:mt-16 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#E6C59C] uppercase">
              Ready to begin?
            </p>
            <h2 className="mt-2 font-display text-2xl md:text-3xl">
              Let’s walk your site and shape your brief together.
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex w-fit items-center gap-2 border border-white/35 px-5 py-3 font-mono text-xs tracking-[0.12em] uppercase transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] cursor-pointer"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </RevealBlock>
      </section>
    </main>
  );
}

export default ProcessPage;
