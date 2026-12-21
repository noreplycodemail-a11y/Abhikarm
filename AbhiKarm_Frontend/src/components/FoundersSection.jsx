import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import anshuSoloImg from '../assets/media/anshu-solo.webp';
import prashantSoloImg from '../assets/media/prashant-solo.webp';
import coFoundersJointImg from '../assets/media/co-founders-joint.webp';

const INDIVIDUAL_FOUNDERS = [
  {
    id: 'anshu',
    index: '01',
    name: 'Ar. Anshu Singh',
    role: 'Architect · Urban Planner',
    education: 'B.Arch, GCA Lucknow (1997)',
    image: anshuSoloImg,
    alt: 'Ar. Anshu Singh at her studio desk at Abhikarm',
    bio: 'With over 27 years of architectural and project management consultancy across Lucknow and Delhi NCR, her practice is known for seamlessly integrating outdoor landscapes with light-filled indoor spaces across residential, commercial, industrial, and hospitality landmarks.',
    credentials: [
      'Director, KCAD Bareilly',
      'Associate Member, ITPI',
      'Vice President, LSR Team (LAA)',
    ],
  },
  {
    id: 'prashant',
    index: '02',
    name: 'Ar. Prashant Pal Singh',
    role: 'Co-Founder · Principal Architect',
    education: 'B.Arch (1997) · 27+ Years Practice',
    image: prashantSoloImg,
    alt: 'Ar. Prashant Pal Singh at his studio desk at Abhikarm',
    bio: 'Shaping the architectural and civic fabric of Lucknow and its satellite towns for over 27 years—pioneering rainwater harvesting at Amausi Airport and Dr. Ram Manohar Lohia Park back in 2002 while leading iconic institutional and sustainable developments.',
    credentials: [
      'President, LAA',
      'Organiser, Lucknow Architecture Festival',
      'IIA UP Chapter',
    ],
  },
];

export default function FoundersSection() {
  return (
    <section
      id="founders"
      className="relative overflow-hidden border-t border-[#E2DFD7] bg-[#F7F6F2] py-20 text-[#0B0F17] md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#D8D6D1] pb-6 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
              <span className="h-[1px] w-7 bg-[#B4834E]" />
              <span>Leadership &amp; Practice</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.025em] text-[#0B0F17]">
              Meet the{' '}
              <span className="font-serif italic text-[#8E6234]">Co-Founders.</span>
            </h2>
          </div>

          <Link
            to="/studio"
            className="group inline-flex w-fit items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#0B0F17] uppercase transition-colors hover:text-[#8E6234]"
          >
            <span>Full Studio Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Band 1: Joint Studio Story (Clean Top-to-Bottom Aligned Split) */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative h-full overflow-hidden bg-[#E4E1D9]">
              <motion.img
                src={coFoundersJointImg}
                alt="Ar. Prashant Pal Singh and Ar. Anshu Singh at the Abhikarm studio"
                loading="lazy"
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="aspect-[3/2] h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between py-1 lg:col-span-6"
          >
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
                Lucknow &amp; Delhi NCR · Since 1997
              </p>
              <h3 className="mt-3 font-display text-3xl leading-[1.14] tracking-[-0.025em] text-[#0B0F17] md:text-4xl">
                Fearless design rooted in{' '}
                <span className="font-serif italic text-[#8E6234]">purposeful action.</span>
              </h3>
              <p className="mt-5 text-base leading-[1.8] text-[#424852]">
                Co-founded by Ar. Anshu Singh and Ar. Prashant Pal Singh, ABHIKARM brings together
                nearly three decades of architectural consultancy, urban planning, and turnkey
                execution—balancing climate responsiveness with cultural permanence.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#D8D6D1] pt-6">
              <div>
                <p className="font-display text-2xl tracking-[-0.02em] text-[#0B0F17] md:text-3xl">
                  1997
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#6A707A] uppercase">
                  GCA Lucknow · Est.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl tracking-[-0.02em] text-[#0B0F17] md:text-3xl">
                  27+ Yrs
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#6A707A] uppercase">
                  Combined Leadership
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Band 2: Individual Founder Portraits Side-by-Side */}
        <div className="mt-16 grid gap-10 border-t border-[#D8D6D1] pt-14 md:mt-20 md:grid-cols-2 md:gap-12 md:pt-16">
          {INDIVIDUAL_FOUNDERS.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col"
            >
              <Link to="/studio" className="block overflow-hidden bg-[#E4E1D9]">
                <img
                  src={founder.image}
                  alt={founder.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="relative mt-6 border-t border-[#D8D6D1] pt-6">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#8E6234] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-[#8E6234] uppercase">
                    {founder.index} / {founder.role}
                  </p>
                  <span className="hidden font-mono text-[10px] tracking-[0.1em] text-[#6A707A] uppercase sm:inline">
                    {founder.education}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl tracking-[-0.02em] text-[#0B0F17] transition-colors group-hover:text-[#8E6234] md:text-3xl">
                  <Link to="/studio">{founder.name}</Link>
                </h3>

                <p className="mt-4 text-sm leading-[1.75] text-[#424852] md:text-base">
                  {founder.bio}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {founder.credentials.map((item) => (
                    <span
                      key={item}
                      className="border border-[#D8D6D1] bg-white px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-[#2E3440] uppercase"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
