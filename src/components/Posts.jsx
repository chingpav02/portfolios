import { useEffect, useState } from 'react'
import { posts as initialPosts } from '../data/portfolioData'
import { Icon } from './Icons'

const STORAGE_KEY = 'chingpav_portfolio_posts_v1'

function loadCustomPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function Posts() {
  const [customPosts, setCustomPosts] = useState(loadCustomPosts)
  const [activeCategory, setActiveCategory] = useState('All')
  const [readingPost, setReadingPost] = useState(null)
  const [composerOpen, setComposerOpen] = useState(false)
  const [form, setForm] = useState({
    title: '',
    category: 'Frontend',
    excerpt: '',
    body: '',
  })

  const allPosts = [...customPosts, ...initialPosts]
  const categories = ['All', ...new Set(allPosts.map((post) => post.category))]

  const filteredPosts =
    activeCategory === 'All'
      ? allPosts
      : allPosts.filter((post) => post.category === activeCategory)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customPosts))
    } catch {
      // Ignore storage errors
    }
  }, [customPosts])

  useEffect(() => {
    if (!readingPost) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setReadingPost(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [readingPost])

  function handleCreatePost(event) {
    event.preventDefault()
    const title = form.title.trim()
    const body = form.body.trim()
    if (!title || !body) return

    const paragraphs = body
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)

    const words = body.split(/\s+/).filter(Boolean).length
    const readMinutes = Math.max(1, Math.ceil(words / 200))

    const newPost = {
      id: `post-${Date.now()}`,
      title,
      category: form.category.trim() || 'General',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
      readTime: `${readMinutes} min read`,
      excerpt:
        form.excerpt.trim() ||
        paragraphs[0].slice(0, 140) + (paragraphs[0].length > 140 ? '…' : ''),
      content: paragraphs,
      isCustom: true,
    }

    setCustomPosts((prev) => [newPost, ...prev])
    setForm({ title: '', category: 'Frontend', excerpt: '', body: '' })
    setComposerOpen(false)
    setActiveCategory('All')
  }

  function handleDeleteCustomPost(id) {
    setCustomPosts((prev) => prev.filter((post) => post.id !== id))
    if (readingPost?.id === id) setReadingPost(null)
  }

  return (
    <section
      id="posts"
      className="border-b border-slate-800/80 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest text-sky-400 uppercase">
              04 / Posts &amp; Learning Notes
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Developer Blog &amp; Study Notes
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Documenting what I build and learn across React, Vue.js, Java,
              Spring Boot, and MySQL.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <div
              className="flex w-full flex-wrap gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1 sm:inline-flex sm:w-auto"
              role="tablist"
              aria-label="Filter posts by category"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-9 flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:flex-initial ${
                    activeCategory === category
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setComposerOpen((prev) => !prev)}
              className="inline-flex min-h-10 w-full items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-500/60 hover:text-sky-300 sm:w-auto"
            >
              {composerOpen ? 'Cancel' : '+ New Post'}
            </button>
          </div>
        </div>

        {composerOpen && (
          <form
            onSubmit={handleCreatePost}
            className="mb-10 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Post Title
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Building My First REST API with Spring Boot"
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-300">
                  Category
                </span>
                <input
                  type="text"
                  placeholder="Frontend, Backend, Database..."
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-300">
                Short Summary (optional)
              </span>
              <input
                type="text"
                placeholder="Brief preview shown on the post card"
                value={form.excerpt}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-300">
                Content
              </span>
              <textarea
                rows={4}
                required
                placeholder="Write your article or study note here. Separate paragraphs with blank lines."
                value={form.body}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, body: e.target.value }))
                }
                className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </label>

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-11 w-full rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 sm:w-auto"
              >
                Publish Post
              </button>
            </div>
          </form>
        )}

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="flex min-w-0 flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:-translate-y-0.5 hover:border-slate-700 sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                  {post.category}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {post.date} · {post.readTime}
                </span>
              </div>

              <h3 className="text-base leading-snug font-bold text-white sm:text-lg">
                {post.title}
              </h3>

              <p className="mt-2.5 mb-6 text-sm leading-relaxed text-slate-400">
                {post.excerpt}
              </p>

              <div className="mt-auto flex items-center justify-between border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => setReadingPost(post)}
                  className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-sky-400 transition hover:text-sky-300"
                >
                  <Icon name="book" size={15} />
                  Read Post
                </button>

                {post.isCustom && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCustomPost(post.id)}
                    className="min-h-9 text-xs font-medium text-rose-400 transition hover:text-rose-300"
                  >
                    Remove
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-modal-title"
          onClick={() => setReadingPost(null)}
        >
          <div
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
                    {readingPost.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {readingPost.date} · {readingPost.readTime}
                  </span>
                </div>
                <h3
                  id="post-modal-title"
                  className="text-xl font-extrabold text-white sm:text-2xl"
                >
                  {readingPost.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setReadingPost(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 transition hover:border-slate-600 hover:text-white"
                aria-label="Close post"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300 sm:text-base">
              {readingPost.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
