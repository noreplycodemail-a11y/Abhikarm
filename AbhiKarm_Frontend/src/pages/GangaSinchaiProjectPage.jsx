import { Building2, CheckCircle2, Download, IndianRupee, MapPin, ShieldCheck, Sun, Trees, Droplets } from 'lucide-react';
import PageHero from '../components/PageHero';
import { CurtainPlate, RevealBlock } from '../components/ArchitecturalMotion';
import gangaFacade from '../assets/pdf-projects/ganga-sinchai-page-9.webp';
import gangaExisting from '../assets/pdf-projects/ganga-sinchai-page-8.webp';
import gangaLobby from '../assets/pdf-projects/ganga-sinchai-page-11.webp';
import gangaOffice from '../assets/pdf-projects/ganga-sinchai-page-14.webp';
import gangaConference from '../assets/pdf-projects/ganga-sinchai-page-16.webp';
import gangaGate from '../assets/pdf-projects/ganga-sinchai-page-21.webp';
import gangaSolar from '../assets/pdf-projects/ganga-sinchai-page-25.webp';

const majorWorks = [
  ['Repair / renovation works', '137.76'],
  ['Internal W/S and sanitation', '25.25'],
  ['Internal electrification', '26.02'],
  ['Conference interior', '36.07'],
  ['Front elevation facade', '167.14'],
  ['Entrance lobby interior', '31.17'],
  ['Chief Engineer rooms', '45.84'],
  ['Fire fighting system', '46.35'],
  ['Lift wells and lifts', '42.91'],
  ['150 KW rooftop solar', '77.29'],
  ['VRF air conditioning', '352.60'],
  ['Boundary and site development', '42.22'],
  ['Rainwater harvesting', '19.12'],
];

const scopes = [
  'Thematic HPL facade and dam sluice gate inspired entrance',
  'Internal water supply and sanitation upgrades',
  'Electrical and electrification modernization',
  'Conference hall and entrance lobby interiors',
  'Two 13-person lifts for accessible vertical movement',
  'Fire fighting system as per NBC requirements',
  '150 KW rooftop solar and VRF air conditioning',
  'Rainwater harvesting and landscaped surroundings',
];

export default function GangaSinchaiProjectPage() {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={gangaGate}
        imageAlt="Ganga Sinchai Bhawan thematic sluice gate inspired entrance"
        projectCredit="Sinchai Nirmal Khand-I · Thelibagh, Lucknow"
        backTo="/work"
        backLabel="Back to Projects"
        eyebrow="02 / Institutional Renovation"
        title="Ganga Sinchai"
        accentTitle="Bhawan"
        actions={
          <a
            href="/pdf/Ganga_Sinchai_Bhawan-compressed.pdf"
            download
            className="inline-flex w-fit items-center gap-2 border border-white/35 bg-white/10 px-5 py-3 font-mono text-[11px] tracking-[0.12em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#B4834E] hover:bg-[#B4834E]"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        }
      />

      <section className="mx-auto max-w-[1380px] px-5 pt-10 md:px-10 md:pt-12">
        <CurtainPlate>
          <div className="grid overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white lg:grid-cols-[1.55fr_0.45fr]">
          <div className="aspect-[16/10] overflow-hidden bg-[#E4E1D9] lg:aspect-auto">
            <img src={gangaFacade} alt="Proposed Ganga Sinchai Bhawan facade" className="h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-2 border-t border-[#E2DFD7] lg:grid-cols-1 lg:border-t-0 lg:border-l">
            {[
              ['Authority', 'Sinchai Nirmal Khand-I, Lucknow'],
              ['Location', 'Thelibagh, Lucknow'],
              ['Project Cost', 'Rs. 1440.65 lakh'],
              ['Status', 'Revised Project 2026'],
            ].map(([label, value]) => (
              <div key={label} className="border-r border-b border-[#E2DFD7] p-5 last:border-b-0 md:p-7 lg:border-r-0">
                <p className="font-mono text-[9px] tracking-[0.14em] text-[#8E6234] uppercase">{label}</p>
                <p className="mt-2 text-sm font-medium leading-snug md:text-base">{value}</p>
              </div>
            ))}
          </div>
          </div>
        </CurtainPlate>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <RevealBlock className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">Project Brief</p>
          </div>
          <div>
            <h2 className="max-w-4xl font-display text-3xl leading-[1.12] tracking-[-0.025em] md:text-5xl">
              A public institutional building reimagined for accessibility, efficiency, and a confident civic identity.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-7 text-[#5A606D] md:text-lg">
              The revised renovation proposal modernizes the Ganga Sinchai Bhawan while preserving its administrative role.
              The scheme improves the building exterior, offices, conference facilities, services, fire safety, accessibility,
              energy performance, and environmental systems.
            </p>
          </div>
        </RevealBlock>
      </section>

      <section className="border-y border-[#E2DFD7] bg-white">
        <div className="mx-auto grid max-w-[1380px] divide-y divide-[#E2DFD7] px-5 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-10">
          {[
            [Building2, 'G+4', 'Institutional building'],
            [IndianRupee, '₹14.4065 cr', 'Total project cost'],
            [ShieldCheck, '2 lifts', 'Accessible movement'],
            [Sun, '150 KW', 'Rooftop solar plant'],
          ].map(([Icon, value, label]) => (
            <div key={label} className="flex items-center gap-4 py-7 md:px-7 md:first:pl-0">
              <Icon className="h-5 w-5 shrink-0 text-[#8E6234]" />
              <div>
                <p className="font-display text-xl md:text-2xl">{value}</p>
                <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#5A606D] uppercase">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <div className="mb-10 flex items-end justify-between border-b border-[#E2DFD7] pb-5">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">Scope of Work</p>
            <h2 className="font-display text-3xl md:text-5xl">Proposed modernization</h2>
          </div>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border border-[#E2DFD7] bg-[#E2DFD7] md:grid-cols-2">
          {scopes.map((scope, index) => (
            <div key={scope} className="flex gap-4 bg-[#F7F6F2] p-5 md:p-7">
              <span className="font-mono text-[10px] text-[#8E6234]">{String(index + 1).padStart(2, '0')}</span>
              <p className="text-sm leading-relaxed md:text-base">{scope}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0B0F17] py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10">
            <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#E6C59C] uppercase">Design Direction</p>
            <h2 className="font-display text-3xl md:text-5xl">Clarity, flow, and civic presence</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[gangaExisting, gangaLobby, gangaOffice].map((image, index) => (
              <figure key={image} className="group overflow-hidden rounded-xl border border-white/10">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={image} alt={['Existing building condition', 'Proposed entrance lobby', 'Proposed office interior'][index]} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <figcaption className="border-t border-white/10 px-5 py-4 font-mono text-[10px] tracking-[0.12em] text-white/70 uppercase">
                  {['Existing condition', 'Entrance lobby', 'Officer interior'][index]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">Cost Summary</p>
            <h2 className="font-display text-3xl md:text-5xl">Major works</h2>
            <p className="mt-5 flex items-center gap-2 text-sm text-[#5A606D]">
              <CheckCircle2 className="h-4 w-4 text-[#8E6234]" />
              Grand total: Rs. 1440.65 lakh
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#E2DFD7]">
            <div className="grid grid-cols-[1fr_auto] border-b border-[#E2DFD7] bg-[#0B0F17] px-5 py-4 font-mono text-[10px] tracking-[0.12em] text-white uppercase">
              <span>Description</span>
              <span>Amount (Lakh)</span>
            </div>
            {majorWorks.map(([name, amount]) => (
              <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-5 border-b border-[#E2DFD7] px-5 py-3.5 last:border-b-0">
                <span className="text-sm text-[#5A606D]">{name}</span>
                <span className="font-mono text-sm font-medium tabular-nums">{amount}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E2DFD7] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[#8E6234] uppercase">Sustainable Measures</p>
              <h2 className="font-display text-3xl md:text-5xl">Designed for lower operating costs</h2>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [Sun, '150 KW', 'Rooftop solar plant', '280 panels with approximately 70% lower grid electricity consumption.'],
              [Building2, 'VRF AC', 'Up to 30% energy saving', 'Centralized variable refrigerant flow system with concealed indoor units.'],
              [Droplets, '2 systems', 'Rainwater harvesting', 'Two harvesting systems for the 300 sq.m. and larger project footprint.'],
            ].map(([Icon, value, title, text]) => (
              <article key={title} className="rounded-xl border border-[#E2DFD7] p-6 md:p-8">
                <Icon className="h-6 w-6 text-[#8E6234]" />
                <p className="mt-8 font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">{value}</p>
                <h3 className="mt-2 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5A606D]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid gap-5 md:grid-cols-2">
          {[gangaConference, gangaGate, gangaSolar].map((image, index) => (
            <div key={image} className={index === 2 ? 'md:col-span-2' : ''}>
              <img src={image} alt={['Conference hall proposal', 'Gate and boundary wall proposal', 'Rooftop solar layout'][index]} className="aspect-[16/10] w-full rounded-xl border border-[#E2DFD7] object-cover" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
