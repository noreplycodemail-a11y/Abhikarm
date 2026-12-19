import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import { isAuthenticated, verifyAdminSession } from '../utils/auth';
import { adminToast } from '../utils/alerts';

export default function AdminLayout() {
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    if (!isAuthenticated()) return undefined;

    verifyAdminSession().then((valid) => {
      if (active && !valid) {
        adminToast.error('Session expired. Please sign in again.');
        navigate('/login', { replace: true, state: { from: location } });
      }
    });

    return () => {
      active = false;
    };
  }, [location, navigate]);

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const handleToggleSidebar = () => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setDesktopSidebarOpen((prev) => !prev);
    } else {
      setMobileSidebarOpen((prev) => !prev);
    }
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-[#F7F6F2] text-[#0B0F17]">
      <Sidebar
        desktopOpen={desktopSidebarOpen}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header
          isSidebarOpen={desktopSidebarOpen || mobileSidebarOpen}
          onToggleSidebar={handleToggleSidebar}
        />

        <div className="flex-1 overflow-y-auto">
          <div className="flex min-h-full flex-col">
            <main className="flex-1 px-4 py-6 md:px-7 md:py-7">
              <Outlet />
            </main>

            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
