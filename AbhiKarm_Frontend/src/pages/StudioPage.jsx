import { Award, Building2, Compass, Droplets, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO, STUDIO_STATS } from '../data/studioData';
import anshuPortrait from '../assets/media/anshu-singh-portrait.jpg';
import prashantPortrait from '../assets/media/prashant-pal-singh-portrait.jpg';
import ratiVyasVilla from '../assets/residential/Residence at Aliganj For Rati vyas.jpg';
import sandeepDrawingRoom from '../assets/residential/dr.Sandeep tiwari/shortlisted pics/double height drawing room 1.JPG';
import pristineTower from '../assets/Commercial/Pristine Tower/COMMERCIAL 3 (1).jpg';
import ayodhyaGuestHouse from '../assets/Hospitality/GUEST HOUSE VIEW 1.jpg';

const STUDIO_IMAGES = [
  { src: ratiVyasVilla, alt: 'Contemporary residence at Aliganj, Lucknow designed by Abhikarm' },
  { src: sandeepDrawingRoom, alt: 'Sunlit double-height drawing room interior by Abhikarm' },
  { src: pristineTower, alt: 'Pristine Tower commercial and retail complex' },
  { src: ayodhyaGuestHouse, alt: 'Arched sandstone and jaali guest house pavilion at Ayodhya' },
];

function StudioPage({ onOpenContact }) {
  return (
    <main>
      <section className="overflow-hidden bg-[#F7F6F2] text-[#0B0F17]">
        <div className="mx-auto max-w-[1380px] px-5 pt-[88px] md:px-10 md:pt-24">
          <div className="grid h-[150px] grid-cols-2 gap-2 overflow-hidden md:h-[230px] md:grid-cols-4">
            {STUDIO_IMAGES.map((image, idx) => (
              <figure key={image.alt} className="group relative overflow-hidden bg-[#D8D6D1]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading={idx > 1 ? 'lazy' : 'eager'}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/45 to-transparent" />
              </figure>
            ))}
          </div>
        </div>

        <div className="relative isolate overflow-hidden py-14 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(11,15,23,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,15,23,0.045) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />

          <div className="relative mx-auto max-w-[1380px] px-5 md:px-10">
            <div className="mb-8 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-px w-8 bg-[#B4834E]" />
              Introduction
            </div>

            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
              <div>
                <p className="mb-4 font-mono text-[10px] tracking-[0.16em] uppercase text-[#6A707A]">
                  {STUDIO_INFO.tagline}
                </p>
                <h1 className="max-w-3xl font-display text-[clamp(2.5rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.045em]">
                  Fearless design.
                  <span className="block text-[#8E6234]">Purposeful action.</span>
                </h1>

                <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-[#424852] md:mt-10 md:text-lg">
                  <p>
                    <strong className="font-semibold text-[#0B0F17]">“ABHI”</strong>, derived
                    from Sanskrit, means “fearless”; <strong className="font-semibold text-[#0B0F17]">“KARM”</strong>{' '}
                    represents action or deed. Together, <strong className="font-semibold text-[#0B0F17]">ABHIKARM</strong>{' '}
                    signifies purposeful action and fearless design—an action-driven approach to
                    architectural consultancy.
                  </p>
                  <p>
                    Co-founded by Ar. Anshu Singh and Ar. Prashant Pal Singh, ABHIKARM is a
                    multidisciplinary architectural consultancy creating innovative, functional,
                    and sustainable designs. With more than two decades of expertise, the studio
                    brings modern ideas together with cultural and contextual relevance.
                  </p>
                </div>
              </div>

              <aside className="relative flex flex-col justify-between overflow-hidden bg-[#0B0F17] p-7 text-white md:p-10">
                <div aria-hidden="true" className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10" />
                <div aria-hidden="true" className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-[#B4834E]/35" />

                <div className="relative">
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#E6C59C]">
                    Our Design Philosophy
                  </p>
                  <h2 className="mt-8 max-w-md font-display text-2xl leading-snug tracking-[-0.02em] md:text-3xl">
                    Spaces that belong to their place—and the people who live in them.
                  </h2>
                </div>

                <p className="relative mt-10 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/75 md:text-base">
                  We bring eco-conscious, energy-efficient practices together with local culture,
                  identity, and everyday function to create timeless spaces.
                </p>
              </aside>
            </div>

            <div className="mt-14 grid grid-cols-2 gap-y-7 border-t border-[#D8D6D1] pt-8 md:mt-20 md:grid-cols-4">
              {STUDIO_STATS.map((stat) => (
                <div key={stat.label} className="border-l border-[#D8D6D1] pl-5 first:border-l-0 first:pl-0 md:pl-7">
                  <p className="font-display text-3xl leading-none tracking-[-0.03em] md:text-4xl">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6A707A]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#D8D6D1] pt-7">
              <p className="max-w-xl text-sm leading-relaxed text-[#5A606D]">
                Have a site, a brief, or an early idea? Let’s shape it into a place with purpose.
              </p>
              <button
                type="button"
                onClick={onOpenContact}
                className="bg-[#0B0F17] px-5 py-3 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B4834E]"
              >
                Start a conversation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Co-Founder & Leadership Section */}
      <section className="border-t border-[#E2DFD7] bg-white py-16 text-[#0B0F17] md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E2DFD7] pb-6 md:mb-14 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
                <span className="h-px w-8 bg-[#B4834E]" />
                <span>Leadership &amp; Practice</span>
              </div>
              <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
                Meet the <span className="text-[#8E6234]">Co-Founders</span>
              </h2>
            </div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#5A606D] uppercase">
              Lucknow &amp; Delhi NCR Practice · Since 1997
            </p>
          </div>

          {/* Co-Founder 01: Ar. Anshu Singh */}
          <div>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Portrait */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#F7F6F2] p-3">
                  <div className="overflow-hidden rounded-xl bg-[#E4E1D9]">
                    <img
                      src={anshuPortrait}
                      alt="Ar. Anshu Singh — Architect & Urban Planner, Co-Founder of Abhikarm"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Bio & Direct Contact */}
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                  Architect · Urban Planner
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#0B0F17]">
                  Ar. Anshu Singh
                </h3>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E2DFD7] bg-[#F7F6F2] px-4 py-2 text-xs text-[#424852]">
                  <GraduationCap className="h-4 w-4 shrink-0 text-[#8E6234]" />
                  <span>B.Arch, Government College of Architecture, Lucknow (1997)</span>
                </div>

                <div className="mt-7 space-y-5 text-base leading-[1.8] text-[#424852] md:text-[1.05rem]">
                  <p>
                    Anshu Singh holds a Bachelor of Architecture degree from the Government College of
                    Architecture, Lucknow (1997). An architect and urban planner with practices in both
                    Lucknow and the National Capital Region (NCR), her firm offers comprehensive
                    architectural and project management consultancy services to a diverse clientele across
                    the public and private sectors.
                  </p>
                  <p>
                    With a distinguished career spanning over 27 years, the practice has undertaken a wide
                    array of projects—varying in scale from single-family dwellings to multistoreyed
                    apartment complexes, encompassing residential, commercial, industrial, and hospitality
                    sectors. One of the hallmarks of her practice is the seamless integration of outdoor
                    and indoor environments, creating a harmonious blend that incorporates natural elements
                    into the built environment.
                  </p>
                </div>

                {/* Direct Contact Bar */}
                <div className="mt-7 grid gap-3 rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] p-4 sm:grid-cols-3 md:p-5">
                  <a
                    href="tel:+919628460460"
                    className="flex items-start gap-2.5 text-sm text-[#0B0F17] transition-colors hover:text-[#8E6234]"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6234]" />
                    <span className="font-mono text-xs tracking-[0.04em]">+91 96284 60460</span>
                  </a>
                  <a
                    href="mailto:anshusingh11@yahoo.co.in"
                    className="flex items-start gap-2.5 text-sm text-[#0B0F17] transition-colors hover:text-[#8E6234]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6234]" />
                    <span className="break-all text-xs md:text-sm">anshusingh11@yahoo.co.in</span>
                  </a>
                  <div className="flex items-start gap-2.5 text-xs leading-snug text-[#5A606D] md:text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6234]" />
                    <span>2/75A, Vibhuti Khand, Gomti Nagar, Lucknow</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Leadership & Affiliations Below Portrait */}
            <div className="mt-10 border-t border-[#E2DFD7] pt-8">
              <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                Leadership &amp; Affiliations
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  [Building2, 'Co-Founder', 'Abhikarm — The Architect Studio'],
                  [Compass, 'Director', 'KCAD, Bareilly (U.P.)'],
                  [Award, 'Associate Member', 'ITPI (Institute of Town Planners, India)'],
                  [Award, 'Vice President', 'LSR Team, LAA (Lucknow Architects Association)'],
                ].map(([Icon, role, org]) => (
                  <div
                    key={`${role}-${org}`}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] p-4 md:p-5"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6234]" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                        {role}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-snug text-[#0B0F17]">{org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Co-Founder 02: Ar. Prashant Pal Singh */}
          <div className="mt-16 border-t border-[#E2DFD7] pt-16 md:mt-24 md:pt-20">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Bio, Pioneer Note & Core Expertise */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                  Co-Founder · Principal Architect
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#0B0F17]">
                  Ar. Prashant Pal Singh
                </h3>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E2DFD7] bg-[#F7F6F2] px-4 py-2 text-xs text-[#424852]">
                  <GraduationCap className="h-4 w-4 shrink-0 text-[#8E6234]" />
                  <span>B.Arch (1997) · 27+ Years of Architectural Practice</span>
                </div>

                <div className="mt-7 space-y-5 text-base leading-[1.8] text-[#424852] md:text-[1.05rem]">
                  <p>
                    Dynamic and innovative architect with a 27-year career shaping the architectural and
                    social fabric of Lucknow and its satellite towns—combining creativity with technical
                    expertise to deliver iconic and sustainable designs.
                  </p>
                  <div className="rounded-xl border-l-2 border-[#B4834E] bg-[#F7F6F2] p-4 md:p-5">
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                      <Droplets className="h-3.5 w-3.5" />
                      <span>Pioneer in Rainwater Harvesting</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#2E3440] md:text-base">
                      Facilitated rainwater harvesting at Amausi Airport and Dr. Ram Manohar Lohia Park,
                      Lucknow back in 2002 when the concept was still in its nascent stage.
                    </p>
                  </div>
                </div>

                {/* Core Expertise */}
                <div className="mt-8">
                  <p className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                    Core Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Architectural Design & Innovation',
                      'Project Management & Leadership',
                      'Sustainable Design Practices',
                      'Slum Rehabilitation',
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#E2DFD7] bg-[#F7F6F2] px-4 py-2 text-xs font-medium text-[#0B0F17]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Portrait */}
              <div className="order-1 lg:order-2 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-[#F7F6F2] p-3">
                  <div className="overflow-hidden rounded-xl bg-[#E4E1D9]">
                    <img
                      src={prashantPortrait}
                      alt="Ar. Prashant Pal Singh — Co-Founder & Principal Architect of Abhikarm"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Key Achievements & Professional Philosophy Aligned Full Width Below Portrait */}
            <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-12">
              <div className="flex flex-col justify-center rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] p-6 md:p-7 lg:col-span-7">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                  Key Achievements
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#424852] md:text-base">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4834E]" />
                    <span>
                      Spearheaded the design and execution of diverse projects, contributing
                      significantly to architectural evolution.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4834E]" />
                    <span>
                      Pioneered sustainable design practices, integrating environmental considerations
                      into project development.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col justify-center rounded-xl bg-[#0B0F17] p-6 text-white md:p-7 lg:col-span-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#E6C59C] uppercase">
                  Professional Philosophy
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">
                  Passionate about creating spaces that inspire and endure—believing in pushing the
                  boundaries of design while maintaining a steadfast commitment to functionality,
                  sustainability, and client satisfaction.
                </p>
              </div>
            </div>

            {/* Full-Width 3x3 Leadership, Memberships & Recognition Grid */}
            <div className="mt-10 border-t border-[#E2DFD7] pt-8">
              <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                Leadership, Memberships &amp; Recognition
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ['President', 'Lucknow Architects Association (LAA)'],
                  ['Ex General Secretary', 'Lucknow Architects Association (LAA)'],
                  ['Ex Vice President', 'Lucknow Architects Association (LAA)'],
                  ['Ex Executive Member', 'IIA UP Chapter'],
                  ['Executive Member', 'GCA Alumni Association'],
                  ['Organiser', 'Lucknow Architecture Festival (LAF)'],
                  ['Jury Member', 'ICILC UltraTech Endowment Awards 2022'],
                  ['Panelist', 'IIA NATCON — Organized by IIA UP Chapter'],
                  ['Co-Organiser', 'Arcause (Walk for a Cause) with Ar. Gita Balakrishnan (Ethos Foundation)'],
                ].map(([role, org]) => (
                  <div
                    key={`${role}-${org}`}
                    className="flex items-start gap-3 rounded-xl border border-[#E2DFD7] bg-[#F7F6F2] p-4 md:p-5"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#8E6234]" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E6234] uppercase">
                        {role}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-snug text-[#0B0F17]">{org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default StudioPage;
