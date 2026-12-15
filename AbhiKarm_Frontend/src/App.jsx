import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

import CustomCursor from './components/CustomCursor';
import FluidCursor from './components/FluidCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import ProjectDrawer from './components/ProjectDrawer';
import ContactModal from './components/ContactModal';
import ContactCta from './components/ContactCta';
import Footer from './components/Footer';
import { smoothScrollTo } from './utils/scroll';
import HomePage from './pages/HomePage';
import StudioPage from './pages/StudioPage';
import DisciplinesPage from './pages/DisciplinesPage';
import WorkPage from './pages/WorkPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import CanttParkingDetailPage from './pages/CanttParkingDetailPage';
import WarMuseumDetailPage from './pages/WarMuseumDetailPage';
import ProcessPage from './pages/ProcessPage';
import GalleryPage from './pages/GalleryPage';
import BlogsPage from './pages/BlogsPage';
import BlogDetailPage from './components/BlogDetailComponent/BlogDetailPage';
import GangaSinchaiProjectPage from './pages/GangaSinchaiProjectPage';
import SportsCentreProjectPage from './pages/SportsCentreProjectPage';
import HospitalityProjectDetailPage from './pages/HospitalityProjectDetailPage';

export default function App() {
  const [ready, setReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const lenisRef = useRef(null);
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;
    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    if (location.hash) {
      const frame = requestAnimationFrame(() => smoothScrollTo(location.hash));
      return () => cancelAnimationFrame(frame);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const modalOpen = Boolean(selectedProject || contactOpen || blogModalOpen);
    if (modalOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, contactOpen, blogModalOpen]);

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B0F17]">
      {/* Architectural Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-[#B4834E]"
      />

      <Preloader onComplete={() => setReady(true)} />
      <CustomCursor />
      <FluidCursor />
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              ready={ready}
              onOpenContact={() => setContactOpen(true)}
              onSelectProject={setSelectedProject}
              onToggleBlogModal={setBlogModalOpen}
            />
          }
        />
        <Route
          path="/studio"
          element={<StudioPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/disciplines"
          element={<DisciplinesPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/work"
          element={
            <WorkPage
              onOpenContact={() => setContactOpen(true)}
              onSelectProject={setSelectedProject}
            />
          }
        />
        <Route
          path="/projects/csjm-community-centre"
          element={<ProjectDetailPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/projects/cantt-multilevel-parking"
          element={<CanttParkingDetailPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/projects/war-museum-lucknow"
          element={<WarMuseumDetailPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/work/ganga-sinchai-bhawan"
          element={<GangaSinchaiProjectPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/work/sports-centre-cantt-lucknow"
          element={<SportsCentreProjectPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/work/:slug"
          element={<HospitalityProjectDetailPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/process"
          element={<ProcessPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/gallery"
          element={<GalleryPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/blogs"
          element={<BlogsPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route
          path="/blogs/:slug"
          element={<BlogDetailPage onOpenContact={() => setContactOpen(true)} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ContactCta onOpenContact={() => setContactOpen(true)} />
      <Footer onOpenContact={() => setContactOpen(true)} />

      <ScrollToTop />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={() => setContactOpen(true)}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
