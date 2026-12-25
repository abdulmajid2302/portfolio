import HeroSection from '../Components/HeroSection';
import ManifestoSection from '../Components/ManifestoSection';
import ProjectsSection from '../Components/ProjectsSection';
import AboutSection from '../Components/AboutSection';
import SkillsSection from '../Components/SkillsSection';
import Education from '../Components/Education';

const Home = ({ darkMode, onOpenProject, onDownloadCV, onCopyEmail }) => {
  return (
    <>
      <HeroSection darkMode={darkMode} onDownloadCV={onDownloadCV} />
      <ManifestoSection />
      <ProjectsSection onOpenProject={onOpenProject} />
      <AboutSection />
      <SkillsSection />
      <Education onCopyEmail={onCopyEmail} />
    </>
  );
};

export default Home;
