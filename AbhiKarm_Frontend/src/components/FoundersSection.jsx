import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Building2, Calendar, Layers } from 'lucide-react';
import anshuSoloImg from '../assets/media/anshu-solo.webp';
import prashantSoloImg from '../assets/media/prashant-solo.webp';
import coFoundersJointImg from '../assets/media/co-founders-joint.webp';

const FOUNDER_BG = {
  anshu: {
    image: anshuSoloImg,
    positionClass: 'object-[42%_22%]',
    alt: 'Ar. Anshu Singh at Abhikarm Studio',
  },
  prashant: {
    image: prashantSoloImg,
    positionClass: 'object-[48%_22%]',
    alt: 'Ar. Prashant Pal Singh at Abhikarm Studio',
  },
};

export default function FoundersSection() {
  const [hoveredFounder, setHoveredFounder] = useState(null);
  const activeBg = hoveredFounder ? FOUNDER_BG[hoveredFounder] : null;
  const isRightDark = Boolean(activeBg);

  return (
    <section
      id="founders"
      className="relative overflow-hidden border-t border-[#E2DFD7] bg-[#F7F4EE] py-14 text-[#0B0F17] md:py-20"
    >
      {/* Rich Architectural 2-Point Perspective Sketch in Top-Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-0 z-[1] hidden w-[420px] select-none lg:block xl:w-[540px]"
      >
        <svg
          viewBox="0 0 600 260"
          fill="none"
          className="h-auto w-full text-[#7A5730]"
        >
          <defs>
            <linearGradient id="sketchFade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="28%" stopColor="currentColor" stopOpacity="0.45" />
              <stop offset="85%" stopColor="currentColor" stopOpacity="0.52" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="glassTint" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8E6234" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#8E6234" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Architectural Horizon & Construction Guide Axes */}
          <path
            d="M24 218H588M48 228H572M145 78L572 162M145 78L48 148"
            stroke="url(#sketchFade)"
            strokeWidth="0.7"
            strokeDasharray="4 4"
          />

          {/* Main Left Cantilevered Pavilion Wing */}
          <path
            d="M150 218V92L318 36V218M140 94L322 32L326 42L144 102Z"
            stroke="url(#sketchFade)"
            strokeWidth="1.25"
            fill="url(#glassTint)"
          />
          {/* Perspective Recessed Side Colonnade */}
          <path
            d="M96 218V120L150 102V218M92 121L150 101"
            stroke="url(#sketchFade)"
            strokeWidth="1"
          />
          {/* Right Wing & Stepped Parapet */}
          <path
            d="M318 52L468 82V218M318 66L468 94M468 110L538 124V218M464 108L542 123"
            stroke="url(#sketchFade)"
            strokeWidth="1.15"
            fill="url(#glassTint)"
          />

          {/* Tall Double-Height Glass Curtain Wall Mullions */}
          <path
            d="M174 84V218M198 76V218M222 68V218M246 60V218M270 52V218M294 44V218"
            stroke="url(#sketchFade)"
            strokeWidth="0.95"
          />
          {/* Horizontal Floor Spandrels & Louvers */}
          <path
            d="M150 132L318 96M150 168L318 144M150 198L318 186"
            stroke="url(#sketchFade)"
            strokeWidth="0.9"
          />
          {/* Right Wing Window Bays */}
          <path
            d="M348 58V218M378 64V218M408 70V218M438 76V218M318 112L468 134M318 156L468 172"
            stroke="url(#sketchFade)"
            strokeWidth="0.85"
          />

          {/* Entrance Podium Steps & Canopy */}
          <path
            d="M210 196L294 188L310 218H198Z"
            stroke="url(#sketchFade)"
            strokeWidth="1"
          />
          <path
            d="M218 210H304M214 214H308"
            stroke="url(#sketchFade)"
            strokeWidth="0.8"
          />

          {/* Stylized Architectural Scale Trees */}
          <path
            d="M72 218V186M72 192C56 192 52 170 68 164C76 154 94 162 90 176C96 184 86 194 72 192Z"
            stroke="url(#sketchFade)"
            strokeWidth="0.95"
          />
          <path
            d="M506 218V178M506 186C488 186 484 160 502 154C514 142 534 152 528 168C536 178 522 188 506 186Z"
            stroke="url(#sketchFade)"
            strokeWidth="0.95"
          />
          <path
            d="M552 218V192M552 198C540 198 538 182 550 178C558 172 570 178 566 188C570 194 562 200 552 198Z"
            stroke="url(#sketchFade)"
            strokeWidth="0.85"
          />
        </svg>
      </div>

      {/* Subtle Bottom-Right Diagonal Architectural Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 z-[1] h-40 w-80 origin-bottom-right -skew-x-12 bg-[#EFE9DD]/75"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Top Heading (Always crisp on light parchment left) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 md:mb-9"
        >
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#8E6234] uppercase">
            <span className="h-[1px] w-7 bg-[#B4834E]" />
            <span>The People &amp; The Practice</span>
          </div>
          <h2 className="font-display text-[clamp(2.2rem,4.3vw,3.8rem)] leading-[0.98] tracking-[-0.025em] text-[#0B0F17]">
            The Minds Behind
            <span className="mt-1 block font-serif italic tracking-[-0.015em] text-[#8E6234]">
              ABHIKARM.
            </span>
          </h2>
        </motion.div>

        {/* Main Split Layout — Equal Top-to-Bottom Alignment */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Joint Studio Portrait with Bronze Side Accent & Bottom Nameplate */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:col-span-6"
          >
            <div className="relative flex-1">
              {/* Left Vertical Bronze Accent Strip anchored strictly to the photo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-6 bottom-6 -left-2.5 z-10 hidden w-2 bg-[#8E6234] sm:block"
              />

              <div className="group relative h-full min-h-[360px] overflow-hidden bg-[#E4E1D9] shadow-[0_24px_60px_rgba(11,15,23,0.12)]">
                <motion.img
                  src={coFoundersJointImg}
                  alt="Ar. Anshu Singh and Ar. Prashant Pal Singh at Abhikarm Studio"
                  loading="lazy"
                  initial={{ scale: 1.04 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Bottom Bronze Frosted Nameplate */}
                <div className="absolute inset-x-0 bottom-0 bg-[#5C462D]/85 px-5 py-4 text-white backdrop-blur-[2px] md:px-6 md:py-5">
                  <p className="font-serif text-lg italic leading-snug sm:text-xl md:text-[1.4rem]">
                    <span
                      onMouseEnter={() => setHoveredFounder('anshu')}
                      onMouseLeave={() => setHoveredFounder(null)}
                      className={`cursor-pointer border-b pb-0.5 transition-colors duration-300 ${
                        hoveredFounder === 'anshu'
                          ? 'border-[#F0CFA4] text-[#F0CFA4]'
                          : 'border-white/40 text-white hover:border-[#F0CFA4] hover:text-[#F0CFA4]'
                      }`}
                    >
                      Ar. Anshu Singh
                    </span>{' '}
                    <span className="mx-1 text-white/80">&amp;</span>{' '}
                    <span
                      onMouseEnter={() => setHoveredFounder('prashant')}
                      onMouseLeave={() => setHoveredFounder(null)}
                      className={`cursor-pointer border-b pb-0.5 transition-colors duration-300 ${
                        hoveredFounder === 'prashant'
                          ? 'border-[#F0CFA4] text-[#F0CFA4]'
                          : 'border-white/40 text-white hover:border-[#F0CFA4] hover:text-[#F0CFA4]'
                      }`}
                    >
                      Ar. Prashant Pal Singh
                    </span>
                  </p>
                  <div className="mt-2.5 flex items-center gap-3 border-t border-white/25 pt-2.5 font-mono text-[10px] tracking-[0.2em] text-[#F0CFA4] uppercase">
                    <span>Co-Founders</span>
                    <span className="text-white/40">|</span>
                    <span className="text-white/90">Abhikarm</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Statement, 3 Stats & Journey CTA — Equal Height */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`relative flex flex-col justify-between overflow-hidden rounded-xl px-6 py-5 transition-all duration-500 sm:px-8 sm:py-6 lg:col-span-6 ${
              isRightDark ? 'shadow-[0_24px_60px_rgba(11,15,23,0.18)]' : ''
            }`}
          >
            {/* Right-Section Scoped Solo Hover Image (Zero Blur, Clear Face Framing) */}
            <AnimatePresence mode="wait">
              {activeBg && (
                <motion.div
                  key={hoveredFounder}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                >
                  <motion.img
                    src={activeBg.image}
                    alt=""
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 1.02 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full w-full object-cover ${activeBg.positionClass}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A10]/80 via-[#070A10]/45 to-[#070A10]/35" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p
                  className={`font-mono text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 ${
                  isRightDark ? 'text-[#F0CFA4]' : 'text-[#8E6234]'
                }`}
              >
                Lucknow &amp; Delhi NCR · Since 1997
              </p>

              <h3
                className={`mt-3 font-display text-[clamp(1.85rem,3.1vw,2.75rem)] leading-[1.08] tracking-[-0.025em] transition-colors duration-300 ${
                  isRightDark ? 'text-white' : 'text-[#0B0F17]'
                }`}
              >
                Two Visionaries.
                <span
                  className={`mt-1 block font-serif italic transition-colors duration-300 ${
                    isRightDark ? 'text-[#F0CFA4]' : 'text-[#8E6234]'
                  }`}
                >
                  One Shared Vision.
                </span>
              </h3>

              <div className="my-5 h-[2px] w-10 bg-[#8E6234]" />

              <p
                className={`max-w-xl text-base leading-[1.78] transition-colors duration-300 md:text-[1.05rem] ${
                  isRightDark ? 'text-white/95' : 'text-[#424852]'
                }`}
              >
                Co-founded by{' '}
                <span
                  onMouseEnter={() => setHoveredFounder('anshu')}
                  onMouseLeave={() => setHoveredFounder(null)}
                  className={`cursor-pointer font-semibold underline decoration-1 underline-offset-4 transition-colors duration-300 ${
                    hoveredFounder === 'anshu'
                      ? 'text-[#F0CFA4] decoration-[#F0CFA4]'
                      : isRightDark
                        ? 'text-white decoration-white/60 hover:text-[#F0CFA4]'
                        : 'text-[#0B0F17] decoration-[#8E6234]/75 hover:text-[#8E6234]'
                  }`}
                >
                  Ar. Anshu Singh
                </span>{' '}
                and{' '}
                <span
                  onMouseEnter={() => setHoveredFounder('prashant')}
                  onMouseLeave={() => setHoveredFounder(null)}
                  className={`cursor-pointer font-semibold underline decoration-1 underline-offset-4 transition-colors duration-300 ${
                    hoveredFounder === 'prashant'
                      ? 'text-[#F0CFA4] decoration-[#F0CFA4]'
                      : isRightDark
                        ? 'text-white decoration-white/60 hover:text-[#F0CFA4]'
                        : 'text-[#0B0F17] decoration-[#8E6234]/75 hover:text-[#8E6234]'
                  }`}
                >
                  Ar. Prashant Pal Singh
                </span>
                , ABHIKARM brings together nearly three decades of architectural consultancy,
                urban planning, and turnkey execution—balancing climate responsiveness with
                cultural permanence.
              </p>
              </div>

              <div>
                {/* 3 Icon Stats */}
                <div
                className={`mt-8 grid grid-cols-3 gap-4 border-t pt-6 transition-colors duration-300 ${
                  isRightDark ? 'border-white/25' : 'border-[#D8D6D1]'
                }`}
              >
                <div
                  className={`border-r pr-3 transition-colors duration-300 ${
                    isRightDark ? 'border-white/25' : 'border-[#D8D6D1]'
                  }`}
                >
                  <Calendar
                    className={`h-4 w-4 transition-colors duration-300 ${
                      isRightDark ? 'text-[#F0CFA4]' : 'text-[#8E6234]'
                    }`}
                  />
                  <p
                    className={`mt-2.5 font-display text-2xl leading-none tracking-[-0.02em] transition-colors duration-300 md:text-3xl ${
                      isRightDark ? 'text-white' : 'text-[#8E6234]'
                    }`}
                  >
                    1997
                  </p>
                  <p
                    className={`mt-1.5 text-xs transition-colors duration-300 ${
                      isRightDark ? 'text-white/85' : 'text-[#5A606D]'
                    }`}
                  >
                    Established
                  </p>
                </div>

                <div
                  className={`border-r px-2 transition-colors duration-300 ${
                    isRightDark ? 'border-white/25' : 'border-[#D8D6D1]'
                  }`}
                >
                  <Layers
                    className={`h-4 w-4 transition-colors duration-300 ${
                      isRightDark ? 'text-[#F0CFA4]' : 'text-[#8E6234]'
                    }`}
                  />
                  <p
                    className={`mt-2.5 font-display text-2xl leading-none tracking-[-0.02em] transition-colors duration-300 md:text-3xl ${
                      isRightDark ? 'text-white' : 'text-[#8E6234]'
                    }`}
                  >
                    27+
                  </p>
                  <p
                    className={`mt-1.5 text-xs transition-colors duration-300 ${
                      isRightDark ? 'text-white/85' : 'text-[#5A606D]'
                    }`}
                  >
                    Years of Practice
                  </p>
                </div>

                <div className="pl-2">
                  <Building2
                    className={`h-4 w-4 transition-colors duration-300 ${
                      isRightDark ? 'text-[#F0CFA4]' : 'text-[#8E6234]'
                    }`}
                  />
                  <p
                    className={`mt-2.5 font-display text-2xl leading-none tracking-[-0.02em] transition-colors duration-300 md:text-3xl ${
                      isRightDark ? 'text-white' : 'text-[#8E6234]'
                    }`}
                  >
                    500+
                  </p>
                  <p
                    className={`mt-1.5 text-xs transition-colors duration-300 ${
                      isRightDark ? 'text-white/85' : 'text-[#5A606D]'
                    }`}
                  >
                    Projects Completed
                  </p>
                </div>
              </div>

              {/* Outline CTA Button */}
              <div className="mt-8">
                <Link
                  to="/studio"
                  className={`inline-flex items-center gap-2.5 border px-6 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isRightDark
                      ? 'border-[#F0CFA4] bg-[#0B0F17]/55 text-white hover:bg-[#F0CFA4] hover:text-[#0B0F17]'
                      : 'border-[#8E6234]/65 text-[#0B0F17] hover:border-[#8E6234] hover:bg-[#8E6234] hover:text-white'
                  }`}
                >
                  <span>Explore Our Journey</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
