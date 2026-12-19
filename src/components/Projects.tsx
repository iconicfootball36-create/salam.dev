import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, FolderGit2, Maximize2, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { useScrollReveal } from '../hooks/usePortfolioHooks';
import { PillButton } from './PillButton';
import { GithubIcon } from './TechIcon';

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[rgb(var(--surface-low))] p-8 text-center">
        <FolderGit2 className="w-10 h-10 opacity-40 mb-3" />
        <p className="text-lg font-bold">{project.title}</p>
        <p className="text-xs text-[rgb(var(--on-surface-variant))] mt-1">{project.category}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="block h-auto w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/visual:scale-[1.015]"
    />
  );
}

export function Projects() {
  const { ref, isVisible } = useScrollReveal();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="pt-[80px] md:pt-[140px]">
      <div ref={ref} className={`app-container mb-6 reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-heading">
          <div>
            <h2 className="display-heading section-heading-title">Featured Projects</h2>
            <p className="section-heading-subtitle">
              Real products built with purpose—click any card to inspect details.
            </p>
          </div>
        </div>
      </div>

      {/* Signature sticky full-screen slides with giant scrolling project-name ticker */}
      <div>
        {PROJECTS.map((project, index) => {
          const tickerText = project.title.toUpperCase();
          return (
            <div key={project.id} className="project-slide">
              {/* Giant scrolling project name behind the card */}
              <div
                className={`project-ticker marquee ${index % 2 === 1 ? 'marquee--reverse' : ''}`}
                aria-hidden="true"
                style={
                  {
                    '--marquee-duration': '38s',
                    '--marquee-gap': '0.35em',
                  } as React.CSSProperties
                }
              >
                <div className="marquee-track">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="marquee-group">
                      {[0, 1, 2].map((repeat) => (
                        <span key={repeat} className="project-ticker-text">
                          {tickerText}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Centered glass floating Project Card */}
              <article className="project-card">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`View ${project.title} details`}
                  className="group/visual relative block w-full overflow-hidden rounded-[14px] sm:rounded-[16px] bg-[rgb(var(--surface))] cursor-pointer text-left"
                >
                  <ProjectVisual project={project} />
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0a0a0ab3] px-3.5 py-2 text-[0.8125rem] font-semibold text-white backdrop-blur-md opacity-0 translate-y-1.5 group-hover/visual:opacity-100 group-hover/visual:translate-y-0 group-focus-visible/visual:opacity-100 group-focus-visible/visual:translate-y-0 transition-all duration-300">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View details</span>
                  </span>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-2 pt-4 pb-1 sm:px-2.5 sm:pt-4 sm:pb-1.5">
                  <div className="min-w-0 flex-1 basis-[260px]">
                    <h3 className="text-[1.1875rem] sm:text-[1.375rem] font-extrabold tracking-[-0.04em] leading-[1.1] text-[rgb(var(--on-surface))]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[0.875rem] sm:text-[0.9375rem] leading-[1.4] text-[rgb(var(--on-surface-variant))]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="whitespace-nowrap rounded-full px-3.5 py-2.5 text-[0.9375rem] font-semibold text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.08)] transition-colors cursor-pointer"
                    >
                      Details
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.08)] transition-colors"
                      >
                        <GithubIcon className="w-[18px] h-[18px]" />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live website`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.08)] transition-colors"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Project Details Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] border border-[rgba(var(--on-surface),0.1)] bg-[rgb(var(--surface-low))] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 px-7 pt-7 pb-2 pr-5">
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: 'rgb(var(--primary))' }}
                >
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="display-heading mt-1 text-[clamp(2rem,5vw,2.75rem)]"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full text-[rgb(var(--on-surface))] hover:bg-[rgba(var(--on-surface),0.08)] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-7 pt-2 pb-7">
              <p className="text-[1.125rem] font-medium leading-[1.5] text-[rgb(var(--on-surface))]">
                {activeProject.summary}
              </p>

              <ul className="mt-4 flex flex-col gap-2 list-none p-0">
                {activeProject.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-[rgb(var(--on-surface-variant))]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 mt-1 flex-none"
                      style={{ color: 'rgb(var(--primary))' }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 overflow-hidden rounded-[14px] border border-[rgba(var(--on-surface),0.08)] bg-[rgb(var(--surface))]">
                <ProjectVisual project={activeProject} />
              </div>

              <h4 className="mt-7 text-[1.125rem] font-bold tracking-[-0.02em] text-[rgb(var(--on-surface))]">
                Overview
              </h4>
              <p className="mt-2 leading-[1.65] text-[rgb(var(--on-surface-variant))]">
                {activeProject.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {activeProject.liveUrl && (
                  <PillButton href={activeProject.liveUrl} variant="solid" external>
                    Visit live site
                  </PillButton>
                )}
                {activeProject.githubUrl && (
                  <PillButton href={activeProject.githubUrl} variant="outline" external>
                    View source
                  </PillButton>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
