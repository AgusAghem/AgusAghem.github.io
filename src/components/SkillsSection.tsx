import { useLocale } from '../context/LocaleContext';
import { portfolioContent } from '../data/portfolio';

export function SkillsSection() {
  const { locale } = useLocale();
  const { sections, skills } = portfolioContent[locale];

  return (
    <section id="skills" className="mx-auto max-w-5xl border-t border-slate-200 px-6 py-16 dark:border-slate-800/80">
      <div className="mb-8 max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {sections.skillsTitle}
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{sections.skillsSubtitle}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              {group.category}
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
