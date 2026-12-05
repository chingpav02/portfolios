import { useState } from 'react'
import { skillGroups } from '../data/portfolioData'
import { Icon } from './Icons'

const statusFilters = [
  { id: 'all', label: 'All Skills' },
  { id: 'practiced', label: 'Practiced' },
  { id: 'learning', label: 'Currently Learning' },
]

function getStatusBadge(status) {
  if (status === 'learning') {
    return {
      label: 'Learning',
      classes: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    }
  }
  if (status === 'learning-practicing') {
    return {
      label: 'Learning & Practicing',
      classes: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    }
  }
  return {
    label: 'Practiced',
    classes: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  }
}

export function Skills() {
  const [filter, setFilter] = useState('all')

  function matchesFilter(status) {
    if (filter === 'all') return true
    if (filter === 'practiced') return status === 'practiced'
    return status === 'learning' || status === 'learning-practicing'
  }

  return (
    <section
      id="skills"
      className="border-b border-slate-800/80 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-sky-400 uppercase">
              02 / Technical Skills
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Technologies &amp; Learning Progress
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              An honest overview distinguishing the technologies I actively use
              in projects from those I am currently learning and practicing.
            </p>
          </div>

          <div
            className="flex w-full flex-wrap gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1 sm:inline-flex sm:w-auto"
            role="tablist"
            aria-label="Filter technical skills by experience status"
          >
            {statusFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`min-h-9 flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition sm:flex-initial sm:px-3.5 ${
                  filter === item.id
                    ? 'bg-sky-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 sm:mb-8">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-sky-400" />
            Practiced in coursework &amp; projects
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />
            Currently learning
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-violet-400" />
            Learning &amp; practicing
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const visibleItems = group.items.filter((item) =>
              matchesFilter(item.status),
            )
            if (visibleItems.length === 0) return null

            return (
              <div
                key={group.category}
                className="flex min-w-0 flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-slate-700 sm:p-6"
              >
                <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5">
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-white sm:text-lg">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {group.description}
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-sky-400">
                    <Icon name="code" size={16} />
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {visibleItems.map((skill) => {
                    const badge = getStatusBadge(skill.status)
                    return (
                      <li
                        key={skill.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3 py-2.5 sm:px-3.5"
                      >
                        <span className="text-sm font-medium text-slate-200">
                          {skill.name}
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.classes}`}
                        >
                          {badge.label}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
