import { useState } from 'react';
import { useLocale } from '../context/LocaleContext';
import { portfolioContent, type ProjectCaseStudy } from '../data/portfolio';

function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const [expanded, setExpanded] = useState(false);
  const { locale } = useLocale();
  const { sections } = portfolioContent[locale];

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium text-sky-700 dark:text-sky-400">
            {project.contextBadge}
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {project.visibilityBadge}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        {expanded && (
          <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
            {project.architectureHighlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="text-xs font-semibold text-sky-700 transition hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
        >
          {expanded ? `− ${sections.hideArchitecture}` : `+ ${sections.showArchitecture}`}
        </button>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { locale } = useLocale();
  const { sections, projects } = portfolioContent[locale];

  return (
    <section id="projects" className="mx-auto max-w-5xl border-t border-slate-200 px-6 py-16 dark:border-slate-800/80">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {sections.projectsTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {sections.projectsSubtitle}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
