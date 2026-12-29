import { useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu, ShieldCheck } from 'lucide-react';
import { getNavItemByPath } from '../data/adminNav';
import { adminToast, showConfirmAlert } from '../utils/alerts';
import { getAdminSession, logoutAdmin } from '../utils/auth';

export default function Header({ isSidebarOpen, onToggleSidebar }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentNav = getNavItemByPath(pathname);
  const session = getAdminSession();

  const handleLogout = async () => {
    const confirmed = await showConfirmAlert({
      title: 'Confirm Logout',
      text: 'End your current Abhikarm Admin session?',
      confirmText: 'Logout',
      cancelText: 'Cancel',
    });
    if (!confirmed) return;

    logoutAdmin();
    adminToast.info('Logged out successfully.');
    navigate('/login', { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-[#E2DFD7] bg-white/95 px-4 backdrop-blur-sm md:px-7">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          aria-expanded={isSidebarOpen}
          title="Toggle sidebar"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D8D3C8] text-[#0B0F17] transition-colors hover:border-[#B4834E] hover:text-[#8E6234]"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div>
          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8E6234] uppercase">
            Abhikarm Admin / {currentNav.eyebrow}
          </p>
          <h1 className="text-base font-semibold tracking-[-0.01em] text-[#0B0F17] md:text-lg">
            {currentNav.label}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2.5 md:gap-3.5">
        <div className="hidden items-center gap-2.5 md:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B0F17] text-[#E6C59C]">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-[#0B0F17]">
              {session?.name || 'Admin'}
            </p>
            <p className="text-[11px] text-[#5A606D]">
              {session?.email || 'abhikarms@gmail.com'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          title="Logout"
          aria-label="Logout"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2DFD7] bg-white text-[#5A606D] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
