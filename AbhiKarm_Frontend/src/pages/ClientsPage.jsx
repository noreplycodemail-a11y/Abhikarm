import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { RevealBlock } from '../components/ArchitecturalMotion';
import { CLIENTS_ROW_ONE, CLIENTS_ROW_TWO } from '../data/clientsData';
import clientsHeroImg from '../assets/pdf-projects/ganga-sinchai-cover.webp';

const CLIENT_GROUPS = [
  {
    id: '01',
    eyebrow: '01 / Government & Public Sector',
    title: 'Authorities, PWD & State Undertakings',
    tag: 'Govt. / PSU',
    clients: CLIENTS_ROW_ONE,
    startIndex: 1,
    gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  },
  {
    id: '02',
    eyebrow: '02 / Banking, Telecom & Private Sector',
    title: 'Financial Institutions & Corporate Partners',
    tag: 'Enterprise',
    clients: CLIENTS_ROW_TWO,
    startIndex: CLIENTS_ROW_ONE.length + 1,
    gridClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
  },
];

function ClientGroupSection({ group }) {
  return (
    <div>
      <RevealBlock className="mb-8 flex flex-col justify-between gap-3 border-b border-[#D8D6D1] pb-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#8E6234] uppercase">
            {group.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-2xl tracking-[-0.02em] text-[#0B0F17] md:text-4xl">
            {group.title}
          </h2>
        </div>
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#5A606D] uppercase">
          {String(group.startIndex).padStart(2, '0')} —{' '}
          {String(group.startIndex + group.clients.length - 1).padStart(2, '0')}
        </span>
      </RevealBlock>

      <div className={`grid gap-5 ${group.gridClass}`}>
        {group.clients.map((client, idx) => {
          const serial = String(group.startIndex + idx).padStart(2, '0');
          return (
            <motion.article
              key={client.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex min-h-[248px] flex-col justify-between overflow-hidden border border-[#DCD7CC] bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B4834E] hover:shadow-[0_20px_40px_-22px_rgba(11,15,23,0.45)]"
            >
              {/* Smooth Dark & Warm Gold Color Overlay on Hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-br from-[#0B0F17] via-[#171E2C] to-[#3B2816] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#B4834E]/28 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#B4834E] transition-transform duration-500 group-hover:scale-x-100"
              />

              {/* Top Serial & Sector Tag */}
              <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#EFECE4] pb-3.5 transition-colors duration-300 group-hover:border-white/15">
                <span className="font-mono text-sm font-semibold tracking-[0.14em] tabular-nums text-[#8E6234] transition-colors duration-300 group-hover:text-[#F0CFA4]">
                  {serial}
                </span>
                <span className="border border-[#E6E0D5] bg-[#FAF8F4] px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-[#5A606D] uppercase transition-all duration-300 group-hover:border-[#B4834E]/50 group-hover:bg-white/10 group-hover:text-[#E6C59C]">
                  {group.tag}
                </span>
              </div>

              {/* Clean Floating Logo Plate */}
              <div className="relative z-10 my-6 flex items-center justify-center">
                <div className="flex h-20 w-20 items-center justify-center bg-[#F7F6F2] p-3 ring-1 ring-[#E8E3D9] transition-all duration-500 group-hover:scale-108 group-hover:bg-white group-hover:ring-[#B4834E]/60 group-hover:shadow-[0_10px_25px_-8px_rgba(0,0,0,0.45)]">
                  <img
                    src={client.logo}
                    alt={client.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Client Name + Animated Gold Bottom Rule */}
              <div className="relative z-10">
                <h3 className="text-center font-display text-[17px] font-medium leading-snug tracking-[-0.01em] text-[#0B0F17] transition-colors duration-300 group-hover:text-white">
                  {client.name}
                </h3>
                <div className="mx-auto mt-3.5 h-[1.5px] w-8 bg-[#D8D2C5] transition-all duration-500 group-hover:w-16 group-hover:bg-[#B4834E]" />
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export default function ClientsPage() {
  return (
    <main className="bg-[#F7F6F2] text-[#0B0F17]">
      <PageHero
        image={clientsHeroImg}
        imageAlt="Ganga Sinchai Bhawan institutional campus designed by Abhikarm"
        breadcrumb="Clients"
        eyebrow="Our Valued Clients"
        title="Trusted by"
        accentTitle="institutions & enterprises."
        description="Over 28 years of architectural, structural, and PMC partnerships across government authorities, PSUs, banking, telecom, and private developments."
      />

      <section className="mx-auto max-w-[1380px] space-y-16 px-5 py-14 md:space-y-20 md:px-10 md:py-20">
        {CLIENT_GROUPS.map((group) => (
          <ClientGroupSection key={group.id} group={group} />
        ))}
      </section>
    </main>
  );
}
