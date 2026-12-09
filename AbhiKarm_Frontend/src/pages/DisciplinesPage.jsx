import { DISCIPLINES } from '../data/studioData';

function DisciplinesPage({ onOpenContact }) {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.65fr] md:items-end md:mb-16">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              What we do
            </p>
            <h1 className="max-w-3xl font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.045em]">
              Five disciplines.
              <span className="block text-[#8E6234]">One considered approach.</span>
            </h1>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[#5A606D] md:justify-self-end md:text-lg">
            From the first site reading to the final planted courtyard, our teams bring architecture,
            interiors, climate, and execution together.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {DISCIPLINES.map((discipline, idx) => {
            const placement =
              idx === 3
                ? 'lg:col-span-3'
                : idx === 4
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2';

            return (
              <article
                key={discipline.id}
                className={`group relative min-h-[330px] overflow-hidden bg-[#0B0F17] text-white ${placement}`}
              >
                <img
                  src={discipline.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/90 via-[#070A10]/35 to-[#070A10]/5 transition-opacity duration-300 group-hover:from-[#070A10]/80" />
                <div className="absolute left-6 top-6 font-mono text-xs tracking-[0.14em] text-[#F0CFA4]">
                  {discipline.id}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="mb-4 h-px w-10 bg-[#B4834E] transition-all duration-300 group-hover:w-16" />
                  <h2 className="font-display text-3xl tracking-[-0.02em] md:text-4xl">
                    {discipline.title}
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 md:text-base">
                    {discipline.scope}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#D8D6D1] pt-8">
          <p className="max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
            Need a multidisciplinary team for your next project? We would be glad to hear about it.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="bg-[#0B0F17] px-5 py-3 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#B4834E]"
          >
            Talk to our team
          </button>
        </div>
      </section>
    </main>
  );
}

export default DisciplinesPage;
