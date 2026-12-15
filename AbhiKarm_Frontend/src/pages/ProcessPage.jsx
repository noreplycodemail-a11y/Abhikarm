import DisciplinesIndex from '../components/DisciplinesIndex';
import { PROCESS_STEPS, STUDIO_INFO } from '../data/studioData';

function ProcessPage({ onOpenContact }) {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <section className="mx-auto max-w-[1380px] px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
        <div className="grid gap-8 border-b border-[#D8D6D1] pb-10 md:grid-cols-[1fr_0.55fr] md:items-end md:pb-14">
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              Our process
            </p>
            <h1 className="max-w-4xl font-display text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.045em]">
              Good work begins with good questions.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[#5A606D] md:justify-self-end md:text-lg">
            {STUDIO_INFO.manifesto}
          </p>
        </div>

        <div className="mt-8">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.num}
              className="grid gap-5 border-b border-[#D8D6D1] py-7 md:grid-cols-[100px_0.75fr_1fr] md:items-center md:gap-10 md:py-9"
            >
              <span className="font-display text-4xl tracking-[-0.05em] text-[#B4834E] md:text-5xl">
                {step.num}
              </span>
              <h2 className="font-display text-2xl tracking-[-0.02em] md:text-3xl">{step.title}</h2>
              <div className="flex items-start gap-5 md:justify-between">
                <p className="max-w-2xl text-sm leading-relaxed text-[#5A606D] md:text-base">
                  {step.line}
                </p>
                <span aria-hidden="true" className="mt-2 hidden h-px w-12 shrink-0 bg-[#B4834E] md:block" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 bg-[#0B0F17] p-7 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#E6C59C] uppercase">
              From concept to handover
            </p>
            <h2 className="mt-3 font-display text-2xl md:text-3xl">
              Let’s start with your brief.
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="w-fit border border-white/35 px-5 py-3 font-mono text-xs tracking-[0.12em] uppercase transition-colors hover:border-[#B4834E] hover:bg-[#B4834E]"
          >
            Start a conversation
          </button>
        </div>
      </section>

      <DisciplinesIndex />
    </main>
  );
}

export default ProcessPage;
