import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { smoothScrollTo } from '../utils/scroll';
import footerCtaBg from '../assets/media/footer-cta-bg.jpg';

const QUICK_LINKS = [
  { label: 'About Us', href: '#studio' },
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Projects', href: '#work' },
  { label: 'Clients', href: '#clients' },
  { label: 'Journal & Blog', href: '#blog' },
];

const SERVICES_LINKS = [
  'Architecture Design',
  'Interior Design',
  'Vastu & Climate',
  'Urban Planning',
  'Landscaping',
];

function SocialIcon({ label, href, children }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -2, scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors duration-300 hover:border-[#B4834E] hover:bg-[#B4834E] hover:text-white"
    >
      {children}
    </motion.a>
  );
}

export default function Footer({ onOpenContact }) {
  const scrollTo = (e, href) => {
    e.preventDefault();
    smoothScrollTo(href);
  };

  return (
    <footer id="contact" className="relative bg-white text-[#0B0F17]">
      
      {/* 1. TOP CTA STRIP */}
      <div className="relative overflow-hidden bg-[#0B0F17]">
        <div className="absolute inset-0">
          <img
            src={footerCtaBg}
            alt="Twilight architectural pavilion with reflecting courtyard"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Directional gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070A10]/75 via-[#070A10]/30 to-[#070A10]/40" />

        {/* Expanded vertical height */}
        <div className="relative z-10 mx-auto flex min-h-[380px] max-w-[1380px] flex-col items-start justify-between gap-8 px-5 py-24 sm:px-10 md:min-h-[460px] md:flex-row md:items-center md:py-40">
          <div className="max-w-2xl">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#F7CE86] uppercase">
              A Unique Vision With Unlimited Possibilities
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl md:text-6xl">
              Let's work together
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="group flex items-center gap-3 bg-white px-8 py-4 text-xs font-mono tracking-[0.1em] uppercase text-[#0B0F17] shadow-xl transition-all hover:bg-[#B4834E] hover:text-white cursor-pointer"
          >
            <span>Free Consultation</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>

      {/* 2. MAIN FOOTER GRID (White Background) */}
      <div className="mx-auto max-w-[1380px] border-x border-gray-200">
        <div className="grid grid-cols-1 border-b border-gray-200 md:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1.5fr]">
          
          {/* Column 1: Contact Info */}
          <div className="flex flex-col justify-between border-b border-gray-200 p-8 md:border-b-0 md:border-r lg:p-12">
            <div className="space-y-6">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="group inline-block border-b border-gray-300 pb-1 font-mono text-sm tracking-wide text-[#0B0F17] transition-colors hover:border-[#B4834E] hover:text-[#B4834E]"
              >
                {STUDIO_INFO.email}
              </a>
              <div className="space-y-2">
                <a
                  href={`tel:${STUDIO_INFO.phone}`}
                  className="block font-mono text-sm tracking-wide text-gray-600 transition-colors hover:text-[#B4834E]"
                >
                  {STUDIO_INFO.phone}
                </a>
                <p className="text-xs leading-relaxed text-gray-500">
                  2/75-A, Vibhuti Khand,
                  <br />
                  Gomti Nagar, Lucknow - 226016
                </p>
              </div>
            </div>
            
            <button
              onClick={onOpenContact}
              className="mt-12 inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-[#0B0F17] transition-colors hover:text-[#B4834E] md:mt-24"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Column 2: Large Logo Center (Fixed Visibility) */}
          <div className="flex flex-col items-center justify-center border-b border-gray-200 bg-white p-8 md:border-b-0 md:border-r lg:p-12">
            <div className="transition-transform duration-300 hover:scale-105">
              <span className="relative inline-flex">
                <img
                  src={STUDIO_INFO.logoDark}
                  alt="Abhikarm Logo"
                  className="h-12 w-auto object-contain grayscale brightness-[4] drop-shadow-[1px_0_0_#000] drop-shadow-[-1px_0_0_#000] drop-shadow-[0_1px_0_#000] drop-shadow-[0_-1px_0_#000] md:h-16"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[13%] top-[33%] aspect-square w-[6%] rounded-full border border-[#0B0F17] bg-[#B4834E]"
                />
              </span>
            </div>

            <p className="mt-6 text-center font-grotesk text-sm font-medium tracking-[0.2em] text-gray-800 uppercase">
              Architects
            </p>
          </div>

          {/* Column 3: Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-8 p-8 lg:p-12">
            {/* Quick Links */}
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-6">
                About
              </h3>
              <ul className="space-y-4">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollTo(e, link.href)}
                      className="text-sm text-gray-700 transition-colors hover:text-[#B4834E]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-gray-400 mb-6">
                Services
              </h3>
              <ul className="space-y-4">
                {SERVICES_LINKS.map((svc) => (
                  <li key={svc}>
                    <a
                      href="#disciplines"
                      onClick={(e) => scrollTo(e, '#disciplines')}
                      className="text-sm text-gray-700 transition-colors hover:text-[#B4834E]"
                    >
                      {svc}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM BAR */}
      <div className="mx-auto max-w-[1380px] border-x border-gray-200">
        <div className="flex flex-col items-center justify-between gap-6 px-8 py-8 md:flex-row lg:px-12">
          {/* Left: Copyright */}
          <p className="font-mono text-[10px] tracking-wider text-gray-500 uppercase">
            © {new Date().getFullYear()} Abhikarm. All Rights Reserved.
          </p>

          {/* Center: Social Icons */}
          <div className="flex items-center gap-3">
            <SocialIcon label="Instagram" href="https://instagram.com">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </SocialIcon>
            <SocialIcon label="X" href="https://x.com">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </SocialIcon>
            <SocialIcon label="LinkedIn" href="https://linkedin.com">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
              </svg>
            </SocialIcon>
            <SocialIcon label="Facebook" href="https://facebook.com">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </SocialIcon>
          </div>

          {/* Right: Developer Credit (Logo Increased) */}
          <a
            href="https://codecrafter.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 font-mono text-[10px] tracking-wider text-gray-500 uppercase transition-colors hover:text-[#0B0F17]"
          >
            <span>Designed & Developed By</span>
            <img
              src={STUDIO_INFO.codeCrafterLogo}
              alt="CodeCrafter"
              // Increased height from h-5 to h-8
              className="h-8 w-auto object-contain brightness-0 opacity-60 transition-opacity group-hover:opacity-100"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}