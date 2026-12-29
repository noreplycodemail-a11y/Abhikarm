import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { STUDIO_INFO } from '../data/studioData';

const NAV_ITEMS = [
  { label: 'Home', href: '/', end: true },
  // { label: 'Disciplines', href: '/disciplines' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/Services' },
  { label: 'Studio', href: '/studio' },

  // { label: 'Gallery', href: '/gallery' },
  { label: 'Articles', href: '/blogs' },
  { label: 'Contact Us', href: '/contact', isContact: true },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const compact = true;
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
        className={`${fixed ? 'fixed' : 'absolute'} top-0 right-0 left-0 z-50 border-b border-[#E2DFD7] bg-[#F7F6F2]/96 text-[#0B0F17] backdrop-blur-md transition-all duration-300 ${
          fixed && !navVisible ? '-translate-y-full' : 'translate-y-0'
        } ${scrolled || !isHome ? 'shadow-xs' : ''}`}
      >
        <div
          className={`mx-auto flex ${
            scrolled || !isHome ? 'h-16' : 'h-20'
          } max-w-[1380px] items-center justify-between px-5 transition-[height] duration-300 md:px-10`}
        >
          {/* Studio Brand Mark */}
          <Link
            to="/"
            onClick={handleLinkClick}
            className="flex shrink-0 items-center gap-3 focus:outline-none"
          >
            <span className="relative inline-flex">
              <img
                src={compact ? STUDIO_INFO.logoDark : STUDIO_INFO.logoLight}
                alt="Abhikarm Architects"
                className={`w-auto object-contain grayscale brightness-[10] transition-all duration-300 ${
                  compact
                    ? 'h-11 md:h-13 drop-shadow-[1px_0_0_#000] drop-shadow-[-1px_0_0_#000] drop-shadow-[0_1px_0_#000] drop-shadow-[0_-1px_0_#000]'
                    : 'h-14 md:h-16 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]'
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

          {/* Unified Architectural Navigation Bar (Home -> Contact Us together) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.end}
                onClick={handleLinkClick}
                className={({ isActive }) => {
                  if (item.isContact) {
                    return `group inline-flex items-center gap-1.5 border px-4 py-2 font-mono text-[12px] lg:text-[13px] font-medium tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-300 ${
                      isActive
                        ? 'border-[#B4834E] bg-[#B4834E] text-white'
                        : compact
                          ? 'border-[#0B0F17] bg-[#0B0F17] text-white hover:border-[#B4834E] hover:bg-[#B4834E]'
                          : 'border-white/35 bg-white/10 text-white hover:border-[#F0CFA4] hover:bg-[#B4834E]'
                    }`;
                  }

                  return `group relative py-1.5 text-[13px] lg:text-[14px] font-medium tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? compact
                        ? 'text-[#8E6234]'
                        : 'text-[#F0CFA4]'
                      : compact
                        ? 'text-[#0B0F17]/85 hover:text-[#8E6234]'
                        : 'text-white/90 hover:text-[#F0CFA4]'
                  }`;
                }}
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {item.isContact ? (
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left transition-transform duration-300 ${
                          compact ? 'bg-[#8E6234]' : 'bg-[#F0CFA4]'
                        } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center border transition-colors ${
              compact
                ? 'border-[#0B0F17]/25 bg-white/70 text-[#0B0F17]'
                : 'border-white/30 bg-[#0B0F17]/50 text-white backdrop-blur-md'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0F17] px-6 pt-28 pb-10 text-[#F7F6F2] md:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <NavLink
                    to={item.href}
                    end={item.end}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                      `flex items-baseline justify-between border-l-2 py-4 pl-4 font-display text-2xl transition-colors ${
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

            <div className="border-t border-white/10 pt-5 font-mono text-[11px] tracking-[0.14em] text-white/60 uppercase">
              {STUDIO_INFO.location}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
