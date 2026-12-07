import { motion } from 'framer-motion';
import { CLIENTS_ROW_ONE, CLIENTS_ROW_TWO } from '../data/clientsData';

function ClientCard({ client }) {
  return (
    <div
      title={client.name}
      className="group flex h-24 w-[156px] shrink-0 items-center justify-center rounded-xl border border-[#E2DFD7] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#B4834E]/70 hover:shadow-md md:h-28 md:w-[176px]"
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

export default function ClientsSlider() {
  return (
    <section id="clients" className="overflow-hidden border-t border-[#E2DFD7] bg-[#F7F6F2] py-20 md:py-24">
      <div className="mx-auto mb-12 max-w-[1380px] px-5 md:mb-14 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E6234]">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Our Valued Clients</span>
            </div>
            <h2 className="font-display text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#0B0F17]">
              Trusted by institutions &amp; enterprises
            </h2>
          </div>

          <span className="font-mono text-xs tracking-[0.1em] uppercase text-[#5A606D]">
            Govt. · PSU · Banking · Telecom
          </span>
        </motion.div>
      </div>

      {/* Dual-Row Counter-Scrolling Client Logo Slider */}
      <div className="relative space-y-5">
        {/* Soft Left & Right Fade Edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F7F6F2] to-transparent md:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F7F6F2] to-transparent md:w-28"
        />

        {/* Row 1: Scrolls Left */}
        <div className="clients-track overflow-hidden py-1">
          <div className="animate-marquee-clients gap-4 px-2">
            {[...CLIENTS_ROW_ONE, ...CLIENTS_ROW_ONE].map((client, idx) => (
              <ClientCard key={`r1-${idx}`} client={client} />
            ))}
          </div>
        </div>

        {/* Row 2: Scrolls Right */}
        <div className="clients-track overflow-hidden py-1">
          <div className="animate-marquee-clients-reverse gap-4 px-2">
            {[...CLIENTS_ROW_TWO, ...CLIENTS_ROW_TWO].map((client, idx) => (
              <ClientCard key={`r2-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
