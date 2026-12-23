import { useLocale } from '../context/LocaleContext';
import { portfolioContent } from '../data/portfolio';

export function Footer() {
  const { locale } = useLocale();
  const { footer } = portfolioContent[locale];

  return (
    <footer id="contact" className="mx-auto max-w-5xl border-t border-slate-200 px-6 py-14 dark:border-slate-800/80">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{footer.title}</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{footer.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${footer.emailCta}`}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            {footer.emailCta}
          </a>
          <a
            href="https://www.linkedin.com/in/agustin-aghem"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/AgusAghem"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500"
          >
            GitHub
          </a>
        </div>
      </div>

      <p className="mt-10 text-xs text-slate-500 dark:text-slate-500">
        © {new Date().getFullYear()} Agustín María Aghem · {footer.rights}
      </p>
    </footer>
  );
}
