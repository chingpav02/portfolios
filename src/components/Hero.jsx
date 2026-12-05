import { profile } from '../data/portfolioData'
import { Icon } from './Icons'

export function Hero() {
  return (
    <section
      id="top"
      className="bg-grid-pattern relative overflow-hidden border-b border-slate-800/80 py-12 sm:py-18 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs leading-snug font-semibold text-emerald-300 sm:mb-6">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-400"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </div>

          <p className="mb-2 font-mono text-xs font-medium text-sky-400 sm:text-sm">
            Hello, I&apos;m
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-3 text-lg font-semibold text-slate-300 sm:text-2xl">
            {profile.role}{' '}
            <span className="block text-sky-400 sm:inline">
              · {profile.careerGoal} Track
            </span>
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:mt-5 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 sm:w-auto"
            >
              Explore Projects
              <Icon name="arrow-right" size={16} />
            </a>
            <a
              href="#skills"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-500/60 hover:text-white sm:w-auto"
            >
              Technical Skills
            </a>
          </div>

          <div
            className="mt-7 flex flex-wrap items-center gap-2 sm:mt-8 sm:gap-2.5"
            aria-label="Social and location links"
          >
            {profile.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith('http') ? '_blank' : undefined}
                rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-500/50 hover:text-sky-300 sm:px-3.5 sm:py-2"
              >
                <Icon name={social.icon} size={15} />
                <span>{social.name}</span>
              </a>
            ))}
            <span className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-800/80 bg-slate-900/50 px-3 py-1.5 text-xs text-slate-400 sm:px-3.5 sm:py-2">
              <Icon name="map-pin" size={14} className="shrink-0 text-sky-400" />
              <span>{profile.location}</span>
            </span>
          </div>
        </div>

        <aside
          className="min-w-0 lg:col-span-5"
          aria-label="Developer profile card"
        >
          <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl shadow-slate-950/80 lg:max-w-none">
            <div className="flex items-center gap-3.5 border-b border-slate-800 bg-slate-900/95 p-4 sm:gap-4 sm:p-5">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                className="h-16 w-16 shrink-0 rounded-xl border-2 border-sky-500/40 object-cover object-top shadow-md sm:h-20 sm:w-20"
              />
              <div className="min-w-0">
                <h2 className="truncate text-base font-bold text-white sm:text-lg">
                  {profile.name}
                </h2>
                <p className="truncate text-xs font-medium text-sky-400 sm:text-sm">
                  {profile.careerGoal}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {profile.university}
                </p>
              </div>
            </div>

            <div className="border-b border-slate-800 bg-slate-950/70 p-4 font-mono text-[11px] leading-relaxed text-slate-300 sm:p-5 sm:text-xs">
              <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                </div>
                <span>profile.js</span>
              </div>
              <pre className="max-w-full overflow-x-auto pb-1">
                <code>{`const developer = {
  name: "${profile.name}",
  location: "${profile.location}",
  education: "IT Student @ RUPP",
  goal: "${profile.careerGoal}",
  core: ["Java", "JavaScript", "Vue.js", "MySQL"],
  learning: ["React", "Spring Boot", "Docker"],
};`}</code>
              </pre>
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-800 text-center">
              <div className="px-2 py-3.5 sm:px-3 sm:py-4">
                <span className="block text-sm font-bold text-white sm:text-lg">
                  RUPP
                </span>
                <span className="mt-0.5 block text-[11px] text-slate-400">
                  IT Major
                </span>
              </div>
              <div className="px-2 py-3.5 sm:px-3 sm:py-4">
                <span className="block text-sm font-bold text-sky-400 sm:text-lg">
                  3
                </span>
                <span className="mt-0.5 block text-[11px] text-slate-400">
                  Projects
                </span>
              </div>
              <div className="px-2 py-3.5 sm:px-3 sm:py-4">
                <span className="block text-sm font-bold text-emerald-400 sm:text-lg">
                  Full Stack
                </span>
                <span className="mt-0.5 block text-[11px] text-slate-400">
                  Career Goal
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
