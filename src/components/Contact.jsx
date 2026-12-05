import { useState } from 'react'
import { profile } from '../data/portfolioData'
import { Icon } from './Icons'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section
      id="contact"
      className="border-b border-slate-800/80 bg-slate-900/35 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <span className="font-mono text-xs font-semibold tracking-widest text-sky-400 uppercase">
            05 / Contact
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Interested in internship opportunities, software development
            collaboration, or discussing web technologies? Feel free to reach
            out.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:gap-4 sm:p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-400">
                <Icon name="mail" size={19} />
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-xs text-slate-400">
                  Email (Placeholder)
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="block truncate text-sm font-semibold text-white transition hover:text-sky-400"
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 transition hover:border-sky-500/50 hover:text-white"
                aria-label="Copy email address"
                title={copied ? 'Copied!' : 'Copy email'}
              >
                <Icon name={copied ? 'check' : 'copy'} size={15} />
              </button>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:gap-4 sm:p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-400">
                <Icon name="map-pin" size={19} />
              </div>
              <div className="min-w-0">
                <span className="block text-xs text-slate-400">Location</span>
                <span className="block text-sm font-semibold text-white">
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6">
              <h3 className="text-base font-bold text-white">
                Open to Practical Experience
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                As an IT student at RUPP focused on becoming a Full Stack Web
                Developer, I welcome internships, junior developer
                opportunities, and collaborative projects using Java,
                JavaScript, Vue.js, React, and MySQL.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="min-w-0 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => {
                    setSubmitted(false)
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }}
                  className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => {
                    setSubmitted(false)
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }}
                  className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-300">
                Message
              </span>
              <textarea
                rows={5}
                required
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) => {
                  setSubmitted(false)
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }}
                className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 sm:w-auto"
              >
                Send Message
                <Icon name="arrow-right" size={16} />
              </button>

              {submitted && (
                <p
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400"
                  role="status"
                >
                  <Icon name="check" size={16} className="shrink-0" />
                  Message ready — thank you for reaching out!
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
