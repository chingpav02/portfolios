import { profile } from '../data/portfolioData'
import { Icon } from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-slate-950 py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-base font-extrabold tracking-tight text-white transition hover:text-sky-400"
          >
            <span
              className="h-2 w-2 rounded-full bg-sky-400"
              aria-hidden="true"
            />
            <span>{profile.brand}</span>
          </a>
          <p className="mt-1.5 text-xs text-slate-500">
            &copy; {CURRENT_YEAR} {profile.name} · {profile.location}. Built
            with React, Vite &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {profile.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.url.startsWith('http') ? '_blank' : undefined}
              rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-sky-500/50 hover:text-white"
              aria-label={social.name}
            >
              <Icon name={social.icon} size={16} />
            </a>
          ))}

          <a
            href="#top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-sky-500/50 hover:text-sky-400"
            aria-label="Back to top"
            title="Back to top"
          >
            <Icon name="arrow-up" size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
