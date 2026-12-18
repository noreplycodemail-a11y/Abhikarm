import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, X } from 'lucide-react';
import logoLight from '../assets/logo-light.png';
import { ADMIN_NAV_ITEMS } from '../data/adminNav';
import { adminToast, showConfirmAlert } from '../utils/alerts';
import { logoutAdmin } from '../utils/auth';

export default function Sidebar({ desktopOpen, mobileOpen, onCloseMobile }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const confirmed = await showConfirmAlert({
      title: 'Sign out of Admin Portal?',
      text: 'You will be redirected to the admin login screen.',
      confirmText: 'Yes, Sign Out',
      cancelText: 'Stay Signed In',
    });
    if (!confirmed) return;

    logoutAdmin();
    adminToast.info('Signed out from Abhikarm Admin Portal.');
    navigate('/login', { replace: true });
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-[#0B0F17]/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 h-dvh shrink-0 overflow-hidden bg-[#0B0F17] text-[#F7F6F2] transition-[transform,width] duration-300 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 w-68' : '-translate-x-full w-68'
        } ${
          desktopOpen
            ? 'lg:w-68 lg:border-r lg:border-white/10'
            : 'lg:w-20 lg:border-r lg:border-white/10'
        }`}
      >
        <div className="flex h-full w-68 flex-col lg:w-full">
          {/* Brand Header */}
          <div
            className={`flex h-16 shrink-0 items-center border-b border-white/10 ${
              desktopOpen ? 'justify-between px-5' : 'justify-between px-5 lg:justify-center lg:px-2'
            }`}
          >
            <div className="flex items-center gap-3">
              <img
                src={logoLight}
                alt="Abhikarm Architects"
                className={`w-auto object-contain brightness-[6] transition-all ${
                  desktopOpen ? 'h-9' : 'h-9 lg:h-7 lg:max-w-14'
                }`}
              />
              <div className={`leading-tight ${!desktopOpen ? 'lg:hidden' : ''}`}>
                <span className="block text-xs font-semibold tracking-[0.18em] text-white uppercase">
                  Abhikarm
                </span>
                <span className="block text-[10px] tracking-[0.14em] text-[#E6C59C] uppercase">
                  Admin Studio
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-white/75 hover:bg-white/10 hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5" aria-label="Admin Navigation">
            <p
              className={`px-3 pb-2 text-[10px] font-semibold tracking-[0.18em] text-white/40 uppercase ${
                !desktopOpen ? 'lg:hidden' : ''
              }`}
            >
              Studio Management
            </p>

            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onCloseMobile}
                  title={!desktopOpen ? item.label : undefined}
                  aria-label={item.label}
                  className={({ isActive }) =>
                    `group flex items-center rounded-lg py-2.5 text-sm font-medium transition-all ${
                      desktopOpen ? 'gap-3 px-3.5' : 'gap-3 px-3.5 lg:justify-center lg:px-0'
                    } ${
                      isActive
                        ? 'bg-[#B4834E] text-white shadow-[0_8px_20px_-10px_rgba(180,131,78,0.85)]'
                        : 'text-white/75 hover:bg-white/6 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive ? 'text-white' : 'text-[#E6C59C]/80 group-hover:text-[#E6C59C]'
                        }`}
                      />
                      <span
                        className={`tracking-[0.02em] whitespace-nowrap ${
                          !desktopOpen ? 'lg:hidden' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Bottom Studio Card & Sign Out */}
          <div className={`shrink-0 border-t border-white/10 ${desktopOpen ? 'p-4' : 'p-4 lg:p-3'}`}>
            <div
              className={`mb-3 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5 ${
                !desktopOpen ? 'lg:hidden' : ''
              }`}
            >
              <p className="text-[10px] tracking-[0.14em] text-[#E6C59C] uppercase">
                Practice Location
              </p>
              <p className="mt-0.5 text-xs text-white/80">
                Vibhuti Khand, Gomti Nagar · Lucknow
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title={!desktopOpen ? 'Sign Out' : undefined}
              aria-label="Sign Out"
              className={`flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] py-2.5 text-xs font-medium tracking-[0.1em] text-white/85 uppercase transition-colors hover:border-[#B4834E] hover:bg-[#B4834E] hover:text-white ${
                desktopOpen ? 'px-4' : 'px-4 lg:px-0'
              }`}
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" />
              <span className={!desktopOpen ? 'lg:hidden' : ''}>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
