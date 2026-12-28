import type { CSSProperties } from 'react';
import { useLocale } from '../context/LocaleContext';
import { portfolioContent } from '../data/portfolio';

export function Footer() {
  const { locale } = useLocale();
  const { footer } = portfolioContent[locale];

  return (
    <footer
      id="footer"
      style={{ '--stagger-delay': '820ms' } as CSSProperties}
      className="animate-fade-up border-t border-slate-200 pt-8 text-xs text-slate-500 dark:border-zinc-800 dark:text-zinc-500"
    >
      <p className="leading-relaxed">{footer.note}</p>
      <p className="mt-2 font-mono">
        © {new Date().getFullYear()} Agustín María Aghem ·{' '}
        <a
          href={`mailto:${footer.emailCta}`}
          className="text-slate-700 underline-offset-4 hover:text-sky-700 hover:underline dark:text-zinc-300 dark:hover:text-sky-400"
        >
          {footer.emailCta}
        </a>
      </p>
    </footer>
  );
}
