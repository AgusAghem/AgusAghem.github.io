import type { CSSProperties } from 'react';
import { useLocale } from '../context/LocaleContext';
import { portfolioContent } from '../data/portfolio';

const stagger = (ms: number): CSSProperties =>
  ({ '--stagger-delay': `${ms}ms` }) as CSSProperties;

export function SkillsSection() {
  const { locale } = useLocale();
  const { sections, skills } = portfolioContent[locale];

  return (
    <section id="skills" className="scroll-mt-24">
      <h2
        style={stagger(700)}
        className="animate-fade-up mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-slate-900 lg:sr-only dark:text-zinc-100"
      >
        {sections.skillsTitle}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((group, idx) => (
          <div
            key={idx}
            style={stagger(720 + idx * 50)}
            className="animate-fade-up rounded-xl border border-slate-200/80 bg-white/70 p-5 dark:border-zinc-800/80 dark:bg-zinc-900/40"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              {group.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
