import { STUDIO_INFO, STUDIO_STATS } from '../data/studioData';
import civicComplex from '../assets/portfolio/civic-complex.jpg';
import studioInterior from '../assets/media/studio-2.jpg';
import corporateHub from '../assets/portfolio/corporate-hub.jpg';
import landscapeProject from '../assets/media/gal-2.jpg';

const STUDIO_IMAGES = [
  { src: civicComplex, alt: 'Contemporary civic architecture beside a reflecting pool' },
  { src: studioInterior, alt: 'Warm, light-filled architectural interior' },
  { src: corporateHub, alt: 'Modern office building in an urban setting' },
  { src: landscapeProject, alt: 'A climate-responsive home surrounded by greenery' },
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
    </main>
  );
}

export default StudioPage;
