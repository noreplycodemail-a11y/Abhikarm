import Hero from '../components/Hero';
import StudioStatement from '../components/StudioStatement';
import DisciplinesIndex from '../components/DisciplinesIndex';
import FoundersSection from '../components/FoundersSection';
import ProjectsShowcase from '../components/ProjectsShowcase';
import OurProcessSection from '../components/OurProcessSection';
import ClientsSlider from '../components/ClientsSlider';
import BlogSection from '../components/BlogSection';
import StickyCurtain from '../components/StickyCurtain';

function HomePage({ ready, onOpenContact, onSelectProject, onToggleBlogModal }) {
  return (
    <main>
      <Hero ready={ready} onOpenContact={onOpenContact} />
      <StickyCurtain zIndex={2}>
        <StudioStatement />
      </StickyCurtain>
      <StickyCurtain zIndex={3}>
        <DisciplinesIndex />
      </StickyCurtain>
      <StickyCurtain zIndex={4}>
        <FoundersSection />
      </StickyCurtain>
      {/* <StickyCurtain zIndex={5}>
        <ProjectsShowcase onSelectProject={onSelectProject} />
      </StickyCurtain>
      <StickyCurtain zIndex={6}>
        <OurProcessSection />
      </StickyCurtain>
      <StickyCurtain zIndex={7}>
        <ClientsSlider />
      </StickyCurtain> */}
      <StickyCurtain zIndex={8} isLast>
        <BlogSection onModalToggle={onToggleBlogModal} />
      </StickyCurtain>
    </main>
  );
}

export default HomePage;
