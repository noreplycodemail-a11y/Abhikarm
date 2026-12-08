import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';

import CustomCursor from './components/CustomCursor';
import FluidCursor from './components/FluidCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StudioStatement from './components/StudioStatement';
import OurProcessSection from './components/OurProcessSection';
import DisciplinesIndex from './components/DisciplinesIndex';
import ProjectsShowcase from './components/ProjectsShowcase';
//import GalleryStrip from './components/GalleryStrip';
//mport ProjectsSection from './components/ProjectsSection';
import ProcessSection from './components/ProcessSection';
import ClientsSlider from './components/ClientsSlider';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import StickyCurtain from './components/StickyCurtain';
import ScrollToTop from './components/ScrollToTop';
import ProjectDrawer from './components/ProjectDrawer';
import ContactModal from './components/ContactModal';

export default function App() {
  const [ready, setReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [portfolioModalOpen, setPortfolioModalOpen] = useState(false);
  const lenisRef = useRef(null);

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
    const modalOpen = Boolean(
      selectedProject || contactOpen || blogModalOpen || portfolioModalOpen
    );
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
  }, [selectedProject, contactOpen, blogModalOpen, portfolioModalOpen]);

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#0B0F17]">
      {/* Architectural Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-[#B4834E]"
      />

      <Preloader onComplete={() => setReady(true)} />
      <FluidCursor />
      <CustomCursor />
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        <Hero ready={ready} onOpenContact={() => setContactOpen(true)} />
        <StickyCurtain zIndex={2}>
          <StudioStatement />
        </StickyCurtain>
        <StickyCurtain zIndex={3}>
          <DisciplinesIndex />
        </StickyCurtain>
        <StickyCurtain zIndex={4}>
          <ProjectsShowcase onSelectProject={setSelectedProject} />
        </StickyCurtain>
        {/* <GalleryStrip />
        <ProjectsSection onModalToggle={setPortfolioModalOpen} /> */}
        <StickyCurtain zIndex={5}>
          <OurProcessSection />
        </StickyCurtain>
        {/* <ProcessSection /> */}
        <StickyCurtain zIndex={6}>
          <ClientsSlider />
        </StickyCurtain>
        <StickyCurtain zIndex={7}>
          <BlogSection onModalToggle={setBlogModalOpen} />
        </StickyCurtain>
        <StickyCurtain zIndex={8} isLast>
          <Footer onOpenContact={() => setContactOpen(true)} />
        </StickyCurtain>
      </main>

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
