import { useLocale } from '../context/LocaleContext';
import { useTheme } from '../context/ThemeContext';
import { portfolioContent } from '../data/portfolio';

export function Navbar() {
  const { locale, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const t = portfolioContent[locale].nav;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5"
      >
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          agusaghem<span className="text-sky-600 dark:text-sky-400">.dev</span>
        </a>

        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-5 text-sm font-medium text-slate-600 sm:flex dark:text-slate-300">
            <a href="#projects" className="transition hover:text-sky-600 dark:hover:text-sky-400">
              {t.projects}
            </a>
            <a href="#experience" className="transition hover:text-sky-600 dark:hover:text-sky-400">
              {t.experience}
            </a>
            <a href="#skills" className="transition hover:text-sky-600 dark:hover:text-sky-400">
              {t.skills}
            </a>
            <a href="#contact" className="transition hover:text-sky-600 dark:hover:text-sky-400">
              {t.contact}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label="Toggle language"
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              {locale === 'en' ? 'ES' : 'EN'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
              title={theme === 'dark' ? t.themeToLight : t.themeToDark}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
