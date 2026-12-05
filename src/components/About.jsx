import {
  education,
  experienceNote,
  languages,
  profile,
  softSkills,
} from '../data/portfolioData'
import { Icon } from './Icons'

export function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/80 bg-slate-900/35 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <span className="font-mono text-xs font-semibold tracking-widest text-sky-400 uppercase">
            01 / About Me
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Background, Education &amp; Career Objective
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Dedicated to building strong engineering fundamentals through
            university studies and hands-on web development projects.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7">
              <h3 className="mb-3.5 text-base font-bold text-white sm:mb-4 sm:text-lg">
                Who I Am
              </h3>
              <div className="space-y-3.5 text-sm leading-relaxed text-slate-300 sm:space-y-4 sm:text-base">
                {profile.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-sky-500/25 bg-sky-500/5 p-5 sm:p-7">
              <div className="mb-3 flex items-center gap-2.5 text-sky-400">
                <Icon name="target" size={19} className="shrink-0" />
                <h3 className="text-base font-bold text-white">
                  Career Objective
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {profile.careerObjective}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-2 text-sky-400">
                  <Icon name="globe" size={18} className="shrink-0" />
                  <h3 className="text-base font-bold text-white">Languages</h3>
                </div>
                <ul className="space-y-3">
                  {languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5 text-sm last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium text-slate-200">
                        {lang.name}
                      </span>
                      <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                        {lang.proficiency}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
                <h3 className="mb-4 text-base font-bold text-white">
                  Soft Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-2.5 text-sky-400">
                <Icon name="graduation" size={20} className="shrink-0" />
                <h3 className="text-base font-bold text-white sm:text-lg">
                  Education
                </h3>
              </div>

              <div className="space-y-6 border-l border-slate-700 pl-4 sm:pl-5">
                {education.map((item) => (
                  <article key={item.institution} className="relative">
                    <span
                      className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-sky-400 sm:-left-[25px]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-medium text-sky-400">
                      {item.period}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-white sm:text-base">
                      {item.institution}
                    </h4>
                    <p className="text-xs font-medium text-slate-300 sm:text-sm">
                      {item.program}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {item.details}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">
                  {experienceNote.title}
                </h3>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                  Student
                </span>
              </div>
              <p className="mb-4 text-xs font-medium text-sky-400">
                {experienceNote.status}
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {experienceNote.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed text-slate-400">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
