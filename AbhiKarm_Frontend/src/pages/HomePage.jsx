import Hero from '../components/Hero';
import StudioStatement from '../components/StudioStatement';
import DisciplinesIndex from '../components/DisciplinesIndex';
import FoundersSection from '../components/FoundersSection';
import ProjectsShowcase from '../components/ProjectsShowcase';
import OurProcessSection from '../components/OurProcessSection';
import ClientsSlider from '../components/ClientsSlider';
import BlogSection from '../components/BlogSection';

function HomePage({ ready, onOpenContact, onSelectProject, onToggleBlogModal }) {
  return (
    <main>
      <Hero ready={ready} onOpenContact={onOpenContact} />
      <div className="relative z-[2] bg-[#F7F6F2] shadow-[0_-18px_40px_rgba(7,10,16,0.14)]">
        <StudioStatement />
        <DisciplinesIndex />
        {/* <FoundersSection /> */}
        {/* <ProjectsShowcase onSelectProject={onSelectProject} />
        <OurProcessSection />*/}
        <ClientsSlider /> 
        {/* <OurProcessSection /> */}
        <BlogSection onModalToggle={onToggleBlogModal} />
      </div>
    </main>
  );
}

export default HomePage;
