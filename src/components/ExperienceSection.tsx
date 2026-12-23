import { useLocale } from '../context/LocaleContext';
import { portfolioContent } from '../data/portfolio';

export function ExperienceSection() {
  const { locale } = useLocale();
  const { sections, experience, education } = portfolioContent[locale];

  return (
    <section id="experience" className="mx-auto max-w-5xl border-t border-slate-200 px-6 py-16 dark:border-slate-800/80">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {sections.experienceTitle}
          </h2>

          <div className="space-y-8">
            {experience.map((job) => (
              <div
                key={`${job.company}-${job.period}`}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{job.role}</h3>
                  <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-sky-700 dark:text-sky-400">
                  {job.company} · <span className="text-slate-500 dark:text-slate-400">{job.location}</span>
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {sections.educationTitle}
          </h2>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-400">
                  {edu.institution}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
