import type { CSSProperties } from 'react';
import { useLocale } from '../context/LocaleContext';
import { portfolioContent } from '../data/portfolio';

const stagger = (ms: number): CSSProperties =>
  ({ '--stagger-delay': `${ms}ms` }) as CSSProperties;

export function ExperienceSection() {
  const { locale } = useLocale();
  const { sections, experience, education } = portfolioContent[locale];

  return (
    <section id="experience" className="scroll-mt-24 space-y-10">
      <div>
        <h2
          style={stagger(280)}
          className="animate-fade-up mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-slate-900 lg:sr-only dark:text-zinc-100"
        >
          {sections.experienceTitle}
        </h2>

        <div className="space-y-6">
          {experience.map((job, idx) => (
            <div
              key={`${job.company}-${job.period}`}
              style={stagger(300 + idx * 70)}
              className="animate-fade-up grid gap-3 rounded-xl border border-transparent p-4 transition hover:border-slate-200 hover:bg-white/80 sm:grid-cols-8 sm:gap-6 dark:hover:border-zinc-800/80 dark:hover:bg-zinc-900/50"
            >
              <div className="font-mono text-xs font-medium uppercase tracking-wide text-slate-500 sm:col-span-2 sm:pt-1 dark:text-zinc-400">
                {job.period}
              </div>

              <div className="sm:col-span-6">
                <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-zinc-100">
                  {job.role} · <span className="text-sky-700 dark:text-sky-400">{job.company}</span>
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-zinc-500">
                  {job.location}
                </p>

                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div id="education" className="scroll-mt-24">
        <h3
          style={stagger(460)}
          className="animate-fade-up mb-4 px-4 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400"
        >
          {sections.educationTitle}
        </h3>

        <div className="space-y-4">
          {education.map((edu, idx) => (
            <a
              key={edu.period}
              href={edu.url}
              target="_blank"
              rel="noreferrer"
              style={stagger(500 + idx * 60)}
              className="animate-fade-up group grid gap-2 rounded-xl border border-transparent p-4 transition hover:border-slate-200 hover:bg-white/80 hover:shadow-sm sm:grid-cols-8 sm:gap-6 dark:hover:border-zinc-800/80 dark:hover:bg-zinc-900/50"
            >
              <div className="font-mono text-xs font-medium uppercase tracking-wide text-slate-500 sm:col-span-2 sm:pt-0.5 dark:text-zinc-400">
                {edu.period}
              </div>

              <div className="sm:col-span-6">
                <h4 className="text-sm font-semibold text-slate-900 transition group-hover:text-sky-700 dark:text-zinc-100 dark:group-hover:text-sky-400">
                  {edu.degree} · <span>{edu.institution}</span>{' '}
                  <span className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                  {edu.details}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
