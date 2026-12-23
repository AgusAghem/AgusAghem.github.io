import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { portfolioContent } from '../data/portfolio';

export type SectionId = 'about' | 'experience' | 'projects' | 'skills';

interface SidebarProps {
  activeSection: SectionId;
}

export function Sidebar({ activeSection }: SidebarProps) {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { hero, nav } = portfolioContent[locale];

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'about', label: nav.about },
    { id: 'experience', label: nav.experience },
    { id: 'projects', label: nav.projects },
    { id: 'skills', label: nav.skills },
  ];

  return (
    <header id="sidebar" className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[40%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky-700 dark:text-sky-400">
          {hero.location}
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-zinc-100">
          <a href="#about">{hero.name}</a>
        </h1>

        <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-800 sm:text-xl dark:text-zinc-200">
          {hero.headline}
        </h2>

        <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {hero.tagline}
        </p>

        {/* Vertical Section Nav (Desktop) */}
        <nav id="sidebar-nav" aria-label="In-page navigation" className="hidden lg:block">
          <ul className="mt-14 w-max space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex items-center py-2"
                  >
                    <span
                      className={`mr-4 h-px transition-all duration-200 ${
                        isActive
                          ? 'w-16 bg-slate-900 dark:bg-zinc-100'
                          : 'w-8 bg-slate-400 group-hover:w-16 group-hover:bg-slate-900 dark:bg-zinc-600 dark:group-hover:bg-zinc-100'
                      }`}
                    />
                    <span
                      className={`font-mono text-xs font-semibold uppercase tracking-widest transition-colors ${
                        isActive
                          ? 'text-slate-900 dark:text-zinc-100'
                          : 'text-slate-500 group-hover:text-slate-900 dark:text-zinc-500 dark:group-hover:text-zinc-100'
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Socials & Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 lg:mt-0">
        <ul className="flex items-center gap-5 font-mono text-xs font-medium text-slate-600 dark:text-zinc-400">
          <li>
            <a
              href="https://github.com/AgusAghem"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-700 dark:hover:text-sky-400"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/agustin-aghem"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-700 dark:hover:text-sky-400"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="mailto:agusaghem@gmail.com"
              className="transition hover:text-sky-700 dark:hover:text-sky-400"
            >
              Email
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <button
            id="lang-toggle"
            type="button"
            onClick={toggleLocale}
            aria-label="Toggle language"
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
          >
            {locale === 'en' ? 'ES' : 'EN'}
          </button>

          <button
            id="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? nav.themeToLight : nav.themeToDark}
            title={theme === 'dark' ? nav.themeToLight : nav.themeToDark}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
          >
            {theme === 'dark' ? 'LIGHT' : 'DARK'}
          </button>
        </div>
      </div>
    </header>
  );
}
