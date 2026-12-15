import { GALLERY_STRIP } from '../data/studioData';

function GalleryPage({ onOpenContact }) {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[1fr_0.6fr] md:items-end">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              Visual journal
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.045em]">
              Details that make
              <span className="block text-[#8E6234]">a place memorable.</span>
            </h1>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[#5A606D] md:justify-self-end md:text-lg">
            A closer look at material, light, craft, and the moments in between across our work.
          </p>
        </div>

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
              <figure
                key={`${item.caption}-${idx}`}
                className={`group relative overflow-hidden bg-[#D8D6D1] ${spanClass}`}
              >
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
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#D8D6D1] pt-8">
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
        </div>
      </section>
    </main>
  );
}

export default GalleryPage;
