import { CLIENTS_ROW_ONE, CLIENTS_ROW_TWO } from '../data/clientsData';

const ALL_CLIENTS = [...CLIENTS_ROW_ONE, ...CLIENTS_ROW_TWO];

const COLUMN_GROUPS = [
  {
    id: 'col-1',
    items: ALL_CLIENTS.filter((_, idx) => idx % 3 === 0),
    animClass: 'animate-clients-vertical-up',
  },
  {
    id: 'col-2',
    items: ALL_CLIENTS.filter((_, idx) => idx % 3 === 1),
    animClass: 'animate-clients-vertical-down',
  },
  {
    id: 'col-3',
    items: ALL_CLIENTS.filter((_, idx) => idx % 3 === 2),
    animClass: 'animate-clients-vertical-up-slow',
  },
];

function VerticalClientCard({ client }) {
  return (
    <div
      title={client.name}
      className="group flex h-28 w-full items-center justify-center border border-[#E2DFD7] bg-white p-4 transition-all duration-300 hover:border-[#B4834E] hover:shadow-[0_10px_28px_rgba(11,15,23,0.06)] md:h-32 md:p-5"
    >
      <img
        src={client.logo}
        alt={client.name}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
}

export default function TrustedClientsVertical() {
  return (
    <section className="border-t border-[#E5E3DC] bg-[#F7F6F2] py-16 md:py-20">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Our Valued Clients</span>
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.75rem)] leading-[1.06] tracking-[-0.02em] text-[#0B0F17]">
              Trusted by Institutions &amp; Enterprises
            </h2>
          </div>

          <span className="font-mono text-xs tracking-[0.1em] text-[#5A606D] uppercase">
            Govt. · PSU · Banking · Telecom
          </span>
        </div>

        {/* 3 Vertical Sliding Columns */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {COLUMN_GROUPS.map((col) => (
            <div
              key={col.id}
              className="vertical-clients-col relative h-[340px] overflow-hidden border border-[#E2DFD7] bg-[#F7F6F2] px-3 sm:h-[380px] md:h-[420px]"
            >
              {/* Soft Top & Bottom Edge Fades */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#F7F6F2] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#F7F6F2] to-transparent"
              />

              <div className={col.animClass}>
                {[0, 1].map((dupIdx) => (
                  <div key={dupIdx} className="flex flex-col gap-3.5 pb-3.5">
                    {col.items.map((client) => (
                      <VerticalClientCard key={`${col.id}-${dupIdx}-${client.name}`} client={client} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
