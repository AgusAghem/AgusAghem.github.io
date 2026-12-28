import type { CSSProperties } from 'react';
import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { portfolioContent } from '../data/portfolio';

export type SectionId = 'about' | 'experience' | 'projects' | 'skills';

const stagger = (ms: number): CSSProperties =>
  ({ '--stagger-delay': `${ms}ms` }) as CSSProperties;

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
        <p
          style={stagger(40)}
          className="animate-fade-up font-mono text-xs font-medium uppercase tracking-widest text-sky-700 dark:text-sky-400"
        >
          {hero.location}
        </p>

        <h1
          style={stagger(100)}
          className="animate-fade-up mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-zinc-100"
        >
          <a href="#about">{hero.name}</a>
        </h1>

        <h2
          style={stagger(160)}
          className="animate-fade-up mt-3 text-lg font-medium tracking-tight text-slate-800 sm:text-xl dark:text-zinc-200"
        >
          {hero.headline}
        </h2>

        <p
          style={stagger(220)}
          className="animate-fade-up mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-zinc-400"
        >
          {hero.tagline}
        </p>

        {/* Vertical Section Nav (Desktop) */}
        <nav id="sidebar-nav" aria-label="In-page navigation" className="hidden lg:block">
          <ul className="mt-14 w-max space-y-2">
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <li
                  key={item.id}
                  style={stagger(280 + idx * 50)}
                  className="animate-fade-up"
                >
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
      <div
        style={stagger(480)}
        className="animate-fade-up mt-8 flex flex-wrap items-center justify-between gap-4 lg:mt-0"
      >
        <ul id="sidebar-socials" aria-label="Social links" className="flex items-center gap-5 text-slate-600 dark:text-zinc-400">
          <li>
            <a
              href="https://github.com/AgusAghem"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="block transition hover:text-sky-700 dark:hover:text-sky-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/agustin-aghem"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="block transition hover:text-sky-700 dark:hover:text-sky-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 1 1 8.3 6.5a1.78 1.78 0 0 1-1.8 1.75ZM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19a.66.66 0 0 0 0 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 0 1 2.7-1.4c1.55 0 3.36.86 3.36 3.66Z" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="mailto:agusaghem@gmail.com"
              aria-label="Email"
              title="agusaghem@gmail.com"
              className="block transition hover:text-sky-700 dark:hover:text-sky-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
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