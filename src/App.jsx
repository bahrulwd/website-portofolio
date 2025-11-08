import PortfolioHero from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import SkillsSection from './components/SkillsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import ModernNavbar from './components/ModernNavbar'
import useActiveSection from './hooks/useActiveSection'

function App() {
  const sections = ['intro', 'services', 'projects', 'experience', 'skills', 'contact'];
  const activeSection = useActiveSection(sections);

  return (
    <>
      {/* Global Navbar */}
      <ModernNavbar activeSection={activeSection} />
      
      {/* Page Sections */}
      <PortfolioHero />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
      
      {/* Footer */}
      <Footer />
    </>
  )
}

export default App
