import { useEffect, useState, type CSSProperties } from 'react';
import { LocaleProvider, useLocale } from './context/LocaleContext';
import { ThemeProvider } from './context/ThemeContext';
import { portfolioContent, type ProjectCaseStudy } from './data/portfolio';
import { Sidebar, type SectionId } from './components/Sidebar';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { Footer } from './components/Footer';
import { Spotlight } from './components/Spotlight';
import { ProjectOverlay } from './components/ProjectOverlay';

function PortfolioShell() {
  const { locale } = useLocale();
  const { about, sections } = portfolioContent[locale];
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const ids: SectionId[] = ['about', 'experience', 'projects', 'skills'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id as SectionId);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen">
      <Spotlight />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16 lg:flex lg:justify-between lg:gap-12 lg:px-12 lg:py-0">
        <Sidebar activeSection={activeSection} />

        <main id="main-content" className="space-y-24 pt-14 lg:w-[56%] lg:py-24">
          <section id="about" className="scroll-mt-24 space-y-4">
            <h2
              style={{ '--stagger-delay': '120ms' } as CSSProperties}
              className="animate-fade-up font-mono text-xs font-semibold uppercase tracking-widest text-slate-900 lg:sr-only dark:text-zinc-100"
            >
              {sections.aboutTitle}
            </h2>
            {about.map((paragraph, idx) => (
              <p
                key={idx}
                style={{ '--stagger-delay': `${160 + idx * 60}ms` } as CSSProperties}
                className="animate-fade-up text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400"
              >
                {paragraph}
              </p>
            ))}
          </section>

          <ExperienceSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <Footer />
        </main>
      </div>

      <ProjectOverlay
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <PortfolioShell />
      </LocaleProvider>
    </ThemeProvider>
  );
}

export default App;
