import PageHero from '../components/PageHero';
import { CurtainPlate, RevealBlock } from '../components/ArchitecturalMotion';
import { GALLERY_STRIP } from '../data/studioData';
import galleryHeroImg from '../assets/residential/HARDOI RESIDENCE/DVJ_9558 - Copy.jpg';

function GalleryPage({ onOpenContact }) {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={galleryHeroImg}
        imageAlt="Double-height dome chandelier atrium at Hardoi Residence"
        projectCredit="Hardoi Residence Atrium · Uttar Pradesh"
        breadcrumb="Gallery"
        eyebrow="Visual Journal"
        title="Details that make"
        accentTitle="a place memorable."
        description="A closer look at material, light, craft, and architectural spaces across our built and ongoing work."
      />

      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-16">

        <div className="grid auto-rows-[280px] gap-4 sm:auto-rows-[320px] sm:grid-cols-2 lg:auto-rows-[360px] lg:grid-cols-3">
          {GALLERY_STRIP.map((item, idx) => {
            const spanClass =
              idx === 0 || idx === 5
                ? 'sm:col-span-2 lg:col-span-2'
                : idx === 7
                  ? 'lg:col-span-2'
                  : idx === 2
                    ? 'lg:row-span-2'
                    : '';

            return (
              <CurtainPlate
                key={`${item.caption}-${idx}`}
                delay={(idx % 3) * 0.08}
                className={`group relative overflow-hidden bg-[#D8D6D1] ${spanClass}`}
              >
                <figure className="relative h-full w-full">
                  <img
                    src={item.image}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/80 via-[#070A10]/5 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm leading-relaxed text-white md:p-6">
                    {item.caption}
                  </figcaption>
                </figure>
              </CurtainPlate>
            );
          })}
        </div>

        <RevealBlock className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#D8D6D1] pt-8">
          <p className="max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
            Looking for a design partner who cares about the details? Tell us what you have in mind.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-[#0B0F17] px-5 py-3 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            Get in touch
          </button>
        </RevealBlock>
      </section>
    </main>
  );
}

export default GalleryPage;
