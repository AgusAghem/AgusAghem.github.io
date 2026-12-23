import { useLocale } from '../context/LocaleContext';
import { portfolioContent } from '../data/portfolio';

export function Hero() {
  const { locale } = useLocale();
  const { hero } = portfolioContent[locale];

  return (
    <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-24">
      <div className="max-w-3xl space-y-5">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky-700 dark:text-sky-400">
          {hero.eyebrow}
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          {hero.name}
        </h1>

        <p className="text-xl font-medium leading-snug text-slate-700 sm:text-2xl dark:text-slate-200">
          {hero.headline}
        </p>

        <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {hero.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-3">
          <a
            href="#projects"
            className="rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {hero.ctaContact}
          </a>
          <a
            href="https://github.com/AgusAghem"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/agustin-aghem"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-2 text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
