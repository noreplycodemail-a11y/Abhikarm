import { motion } from 'framer-motion';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { smoothScrollTo } from '../utils/scroll';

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
  'Master Planning',
  'Turnkey & PMC',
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
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors duration-300 hover:border-[#B4834E] hover:bg-[#B4834E] hover:text-white"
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
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#07090E] text-[#F7F6F2] border-t border-white/10"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[520px] -translate-x-1/2 rounded-full bg-[#B4834E]/10 blur-[90px]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 pt-10 pb-6 md:px-10 md:pt-12 md:pb-7">
        {/* Compact 4-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.25fr]">
          {/* Col 1: Brand Logo & Socials */}
          <div>
            <img
              src={STUDIO_INFO.logoLight}
              alt="Abhikarm — The Architect Studio"
              className="h-11 w-auto object-contain"
            />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/60">
              Architecture, interior design, Vastu, and master planning crafted with clarity.
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              <SocialIcon label="Instagram" href="https://instagram.com">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </SocialIcon>
              <SocialIcon label="X" href="https://x.com">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="LinkedIn" href="https://linkedin.com">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Facebook" href="https://facebook.com">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-grotesk text-base font-semibold tracking-tight text-white">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#E6C59C]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#B4834E] transition-transform duration-300 group-hover:translate-x-1" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Services */}
          <div>
            <h3 className="font-grotesk text-base font-semibold tracking-tight text-white">
              Our Services
            </h3>
            <ul className="mt-3.5 space-y-2">
              {SERVICES_LINKS.map((svc) => (
                <li key={svc}>
                  <a
                    href="#disciplines"
                    onClick={(e) => scrollTo(e, '#disciplines')}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#E6C59C]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#B4834E] transition-transform duration-300 group-hover:translate-x-1" />
                    <span>{svc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div>
            <h3 className="font-grotesk text-base font-semibold tracking-tight text-white">
              Contact Us
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={`tel:${STUDIO_INFO.phone}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E6C59C]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#B4834E]" />
                  <span className="tabular-nums">{STUDIO_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E6C59C]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#B4834E]" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B4834E]" />
                <span>2/75-A, Vibhuti Khand, Gomti Nagar, Lucknow - 226016 (U.P.)</span>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#E6C59C] underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  Book a Consultation →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Bottom Divider & Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-5 md:flex-row">
          <p className="font-mono text-[11px] tracking-[0.06em] text-white/55 text-center md:text-left">
            © {new Date().getFullYear()} Abhikarm — The Architect Studio. All Rights Reserved.
          </p>

          <a
            href="https://codecrafter.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 text-[11px] tracking-[0.06em] text-white/65 transition-colors hover:text-white"
          >
            <span>Designed &amp; Developed By</span>
            <img
              src={STUDIO_INFO.codeCrafterLogo}
              alt="CodeCrafter Web Solutions"
              className="h-7 w-auto object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
