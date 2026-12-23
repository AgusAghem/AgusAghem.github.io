import { useLocale } from '../context/LocaleContext';
import { portfolioContent, type ProjectCaseStudy } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { locale } = useLocale();
  const { sections, projects } = portfolioContent[locale];

  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-slate-900 lg:sr-only dark:text-zinc-100">
        {sections.projectsTitle}
      </h2>

      <ul className="group/list space-y-8">
        {projects.map((project) => {
          const preview = project.media[0];
          return (
            <li
              key={project.id}
              className="transition-opacity duration-200 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="group relative grid w-full cursor-pointer gap-4 rounded-xl border border-transparent p-4 text-left transition hover:border-slate-200 hover:bg-white/80 hover:shadow-sm sm:grid-cols-8 sm:gap-6 dark:hover:border-zinc-800/80 dark:hover:bg-zinc-900/50"
              >
                {/* Compact Media Thumbnail Slot (No years) */}
                <div className="sm:col-span-2">
                  <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-100 font-mono text-[10px] uppercase tracking-wider text-slate-500 transition group-hover:border-sky-400/60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500">
                    {preview?.src ? (
                      <img
                        src={preview.src}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span>{project.visibilityBadge}</span>
                    )}
                  </div>
                </div>

                {/* Project Summary & Stack */}
                <div className="sm:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold leading-snug text-slate-900 transition group-hover:text-sky-700 dark:text-zinc-100 dark:group-hover:text-sky-400">
                      {project.title} <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                    </h3>
                  </div>

                  <p className="mt-1 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-400">
                    {project.contextBadge}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:text-sky-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 font-mono text-[11px] font-medium text-slate-500 group-hover:text-sky-700 dark:text-zinc-500 dark:group-hover:text-sky-400">
                    {sections.openCaseStudy} ↗
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
