import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studioData';

const NAV_ITEMS = [
  { label: 'Studio', href: '/studio' },
  { label: 'Disciplines', href: '/disciplines' },
  { label: 'Work', href: '/work' },
  { label: 'Process', href: '/process' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blogs', href: '/blogs' },
];

export default function Navbar({ onOpenContact }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const compact = scrolled || !isHome;
  const fixed = sticky || !isHome;

  useEffect(() => {
    setMobileOpen(false);
    let previousY = window.scrollY;
    let isSticky = pathname !== '/';
    setSticky(isSticky);
    setNavVisible(true);

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 48);

      if (pathname === '/' && currentY <= 8) {
        isSticky = false;
        setSticky(false);
        setNavVisible(true);
      } else if (currentY < previousY - 4) {
        isSticky = true;
        setSticky(true);
        setNavVisible(true);
      } else if (currentY > previousY + 4 && isSticky) {
        setNavVisible(false);
      }

      previousY = currentY;
    };

    setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`${fixed ? 'fixed' : 'absolute'} top-0 left-0 right-0 z-50 transition-all duration-300 ${
          fixed && !navVisible ? '-translate-y-full' : 'translate-y-0'
        } ${
          compact
            ? 'bg-[#F7F6F2]/96 backdrop-blur-sm border-b border-[#E2DFD7] text-[#0B0F17] shadow-xs'
            : 'bg-gradient-to-b from-black/30 via-black/10 to-transparent text-white'
        }`}
      >
        <div className={`mx-auto flex ${compact ? 'h-16' : 'h-20'} max-w-[1380px] items-center justify-between px-5 transition-[height] duration-300 md:px-10`}>
          <Link
            to="/"
            onClick={handleLinkClick}
            className="flex items-center gap-3 focus:outline-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            <span className="relative inline-flex">
              <img
                src={compact ? STUDIO_INFO.logoDark : STUDIO_INFO.logoLight}
                alt="Abhikarm Architects"
                className={`w-auto object-contain grayscale brightness-[10] transition-all duration-300 ${
                  compact
                    ? 'h-12 md:h-14 drop-shadow-[1px_0_0_#000] drop-shadow-[-1px_0_0_#000] drop-shadow-[0_1px_0_#000] drop-shadow-[0_-1px_0_#000]'
                    : 'h-16 md:h-18 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]'
                }`}
              />
              {compact && (
                <img
                  src={STUDIO_INFO.logoDark}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain brightness-0"
                  style={{ clipPath: 'inset(0 75% 0 0)' }}
                />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[13%] top-[33%] aspect-square w-[6%] rounded-full border border-[#0B0F17] bg-[#B4834E]"
              />
            </span>
          </Link>

          {/* Nav Links: Sleek frosted glass pill over hero, clean flat links when scrolled */}
          <nav
            className={`hidden md:flex items-center gap-8 transition-all duration-500 ${
              compact
                ? ''
                : 'rounded-full border border-white/20 bg-[#0B0F17]/55 px-8 py-2.5 backdrop-blur-md shadow-lg'
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `border-b pb-1 text-[13px] font-medium tracking-[0.1em] uppercase transition-colors ${
                    isActive
                      ? compact
                        ? 'border-[#B4834E] text-[#8E6234]'
                        : 'border-[#F0CFA4] text-[#F0CFA4]'
                      : compact
                        ? 'border-transparent text-[#0B0F17] hover:text-[#8E6234]'
                        : 'border-transparent text-white/95 hover:text-[#F0CFA4]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenContact}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-mono tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer shadow-md ${
                compact
                  ? 'bg-[#0B0F17] text-white hover:bg-[#B4834E]'
                  : 'bg-white text-[#0B0F17] hover:bg-[#B4834E] hover:text-white'
              }`}
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                compact
                  ? 'border-[#0B0F17]/25 text-[#0B0F17]'
                  : 'border-white/30 bg-[#0B0F17]/50 text-white backdrop-blur-md'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0F17] text-[#F7F6F2] px-6 pt-28 pb-10 md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <NavLink
                    to={item.href}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between border-l-2 py-5 pl-4 font-display text-3xl transition-colors ${
                        isActive
                          ? 'border-[#B4834E] text-[#E6C59C]'
                          : 'border-transparent text-[#F7F6F2]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        <span
                          className={`font-mono text-xs ${
                            isActive ? 'text-[#E6C59C]' : 'text-[#B4834E]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="w-full rounded-full bg-[#B4834E] py-4 font-mono text-xs tracking-[0.16em] uppercase text-white"
            >
              Start a Conversation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
