import { useEffect, useState } from 'react'
import { projects } from '../data/portfolioData'
import { Icon } from './Icons'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  useEffect(() => {
    if (!selectedProject) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  return (
    <section
      id="projects"
      className="border-b border-slate-800/80 bg-slate-900/35 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-sky-400 uppercase">
              03 / Featured Projects
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Practical Projects I&apos;ve Built
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Hands-on frontend, backend, and database projects built to apply
              real-world software engineering concepts.
            </p>
          </div>

          <div
            className="flex w-full flex-wrap gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1 sm:inline-flex sm:w-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`min-h-9 flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition sm:flex-initial sm:px-3.5 ${
                  activeCategory === category
                    ? 'bg-sky-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 transition duration-200 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-xl hover:shadow-sky-950/40"
            >
              <div
                className={`relative border-b border-slate-800 bg-gradient-to-br ${project.accent} p-5 sm:p-6`}
              >
                <div className="mb-4 flex items-center justify-between gap-2 sm:mb-5">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${project.badgeColor}`}
                  >
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    0{index + 1}
                  </span>
                </div>

                <div
                  className="rounded-xl border border-slate-700/60 bg-slate-950/75 p-3.5 backdrop-blur-sm sm:p-4"
                  aria-hidden="true"
                >
                  <div className="mb-2 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-slate-600" />
                    <span className="h-2 w-2 rounded-full bg-slate-600" />
                    <span className="h-2 w-2 rounded-full bg-slate-600" />
                  </div>
                  <div className="space-y-1 font-mono text-[11px] text-slate-400">
                    <div className="truncate text-sky-300">
                      $ stack: {project.tech.slice(0, 3).join(' · ')}
                    </div>
                    <div className="truncate text-slate-500">
                      {project.features.length} core features implemented
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-bold tracking-tight text-white transition group-hover:text-sky-400 sm:text-xl">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {project.shortDesc}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Icon
                        name="check"
                        size={14}
                        className="mt-0.5 shrink-0 text-sky-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-sky-400 transition hover:text-sky-300"
                  >
                    View Details
                    <Icon name="arrow-right" size={15} />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 transition hover:border-sky-500/50 hover:text-white"
                      aria-label={`${project.title} GitHub repository`}
                      title="GitHub Repository (Placeholder)"
                    >
                      <Icon name="github" size={15} />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target={
                          project.liveUrl.startsWith('http')
                            ? '_blank'
                            : undefined
                        }
                        rel={
                          project.liveUrl.startsWith('http')
                            ? 'noreferrer'
                            : undefined
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 transition hover:border-sky-500/50 hover:text-white"
                        aria-label={`${project.title} live preview`}
                        title="Live Preview"
                      >
                        <Icon name="external" size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${selectedProject.badgeColor}`}
                >
                  {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-xl font-extrabold text-white sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 transition hover:border-slate-600 hover:text-white"
                aria-label="Close project details"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {selectedProject.longDesc}
            </p>

            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Implemented Features
              </h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {selectedProject.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Icon
                      name="check"
                      size={16}
                      className="mt-0.5 shrink-0 text-sky-400"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:flex-wrap">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 sm:w-auto"
              >
                <Icon name="github" size={16} />
                View Source Code
              </a>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target={
                    selectedProject.liveUrl.startsWith('http')
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    selectedProject.liveUrl.startsWith('http')
                      ? 'noreferrer'
                      : undefined
                  }
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-sky-500/60 sm:w-auto"
                >
                  Live Preview
                  <Icon name="external" size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
