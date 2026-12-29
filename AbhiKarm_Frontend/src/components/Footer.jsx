import { motion } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studioData';

const isLocalBrowser =
  typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname);
const envAdminUrl = import.meta.env.VITE_ADMIN_URL?.trim();
const ADMIN_LOGIN_URL =
  envAdminUrl && (isLocalBrowser || !envAdminUrl.includes('localhost'))
    ? envAdminUrl
    : isLocalBrowser
      ? 'http://localhost:5174/login'
      : 'https://admin-abhikarm.vercel.app/login';

const QUICK_LINKS = [
  { label: 'Studio', to: '/studio' },
  { label: 'Disciplines', to: '/disciplines' },
  { label: 'Projects', to: '/work' },
  { label: 'Clients', to: '/clients' },
  { label: 'Journal & Blog', to: '/blogs' },
];

const SERVICES_LINKS = [
  { label: 'Architecture Design', to: '/disciplines/architecture' },
  { label: 'Interior Design', to: '/disciplines/interior' },
  { label: 'Vastu', to: '/disciplines/vastu' },
  { label: 'Urban Planning', to: '/disciplines/urban-planning' },
  { label: 'Landscaping', to: '/disciplines/landscaping' },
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
      className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-400 text-gray-800 transition-colors duration-300 hover:border-[#B4834E] hover:bg-[#B4834E] hover:text-white"
    >
      {children}
    </motion.a>
  );
}

export default function Footer({ onOpenContact }) {
  return (
    <footer id="contact" className="relative bg-white text-[#0B0F17]">

      {/* 2. MAIN FOOTER GRID (White Background) */}
      <div className="mx-auto max-w-[1380px] border-x border-gray-300">
        <div className="grid grid-cols-1 border-b border-gray-300 md:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1.5fr]">
          
          {/* Column 1: Contact Info */}
          <div className="flex flex-col justify-between border-b border-gray-300 p-8 md:border-b-0 md:border-r lg:p-12">
            <div className="space-y-6">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="group inline-block border-b border-gray-400 pb-1 font-mono text-sm tracking-wide text-[#0B0F17] transition-colors hover:border-[#B4834E] hover:text-[#B4834E]"
              >
                {STUDIO_INFO.email}
              </a>
              <div className="space-y-2.5">
                <a
                  href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-block font-mono text-sm tracking-wide text-[#2E3440] transition-colors hover:text-[#B4834E] hover:underline"
                >
                  {STUDIO_INFO.phone}
                </a>
                {/* Clickable Map Redirect */}
                <a
                  href={STUDIO_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs leading-relaxed text-[#5A606D] transition-colors hover:text-[#B4834E]"
                >
                  2/75-A, Vibhuti Khand,
                  <br />
                  Gomti Nagar, Lucknow - 226016
                </a>
              </div>
            </div>
            
            <div className="mt-12 flex flex-wrap items-center gap-4 md:mt-24">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-[#0B0F17] transition-colors hover:text-[#B4834E] cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href={ADMIN_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#D8D6D1] bg-[#F7F6F2] px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#0B0F17] transition-colors hover:border-[#8E6234] hover:bg-[#8E6234] hover:text-white"
              >
                <Lock className="h-3 w-3" />
                <span>Admin Login</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Large Logo Center (Fixed Visibility) */}
          <div className="flex flex-col items-center justify-center border-b border-gray-300 bg-white p-8 md:border-b-0 md:border-r lg:p-12">
            <div className="transition-transform duration-300 hover:scale-105">
              <span className="relative inline-flex">
                <img
                  src={STUDIO_INFO.logoDark}
                  alt="Abhikarm Logo"
                  className="h-12 w-auto object-contain grayscale brightness-[4] drop-shadow-[1px_0_0_#000] drop-shadow-[-1px_0_0_#000] drop-shadow-[0_1px_0_#000] drop-shadow-[0_-1px_0_#000] md:h-16"
                />
                <img
                  src={STUDIO_INFO.logoDark}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain brightness-0"
                  style={{ clipPath: 'inset(0 75% 0 0)' }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[13%] top-[33%] aspect-square w-[6%] rounded-full border border-[#0B0F17] bg-[#B4834E]"
                />
              </span>
            </div>

            {/* Text made darker */}
            <p className="mt-6 text-center font-grotesk text-sm font-medium tracking-[0.2em] text-[#0B0F17] uppercase">
              Architects
            </p>
          </div>

          {/* Column 3: Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-8 p-8 lg:p-12">
            {/* Quick Links */}
            <div>
              {/* Heading made darker */}
              <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8E6234] mb-6 font-semibold">
                About
              </h3>
              <ul className="space-y-4">
                {QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm font-medium text-[#2E3440] transition-colors hover:text-[#B4834E]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={ADMIN_LOGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2E3440] transition-colors hover:text-[#B4834E]"
                  >
                    <span>Admin Panel</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8E6234]" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Services Links */}
            <div>
              {/* Heading made darker */}
              <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8E6234] mb-6 font-semibold">
                Services
              </h3>
              <ul className="space-y-4">
                {SERVICES_LINKS.map((svc) => (
                  <li key={svc.to}>
                    <Link
                      to={svc.to}
                      className="text-sm font-medium text-[#2E3440] transition-colors hover:text-[#B4834E]"
                    >
                      {svc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM BAR */}
      <div className="mx-auto max-w-[1380px] border-x border-gray-300">
        <div className="flex flex-col items-center justify-between gap-6 px-8 py-8 md:flex-row lg:px-12">
          {/* Left: Copyright (Made darker) */}
          <p className="font-mono text-[10px] tracking-wider text-[#5A606D] uppercase">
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

          {/* Right: Developer Credit (Made darker) */}
          <a
            href="https://codecrafter.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 font-mono text-[10px] tracking-wider text-[#5A606D] uppercase transition-colors hover:text-[#0B0F17]"
          >
            <span>Designed & Developed By</span>
            <img
              src={STUDIO_INFO.codeCrafterLogo}
              alt="CodeCrafter"
              className="h-8 w-auto object-contain brightness-0 opacity-70 transition-opacity group-hover:opacity-100"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}