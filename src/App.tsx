import { LocaleProvider } from './context/LocaleContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <div className="min-h-screen">
          <Navbar />
          <main>
            <Hero />
            <ProjectsSection />
            <ExperienceSection />
            <SkillsSection />
          </main>
          <Footer />
        </div>
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
