import { projects } from '../data/projects.js'

export default function Work() {
  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-16">
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Work</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.href}
            className="group flex flex-col rounded-2xl border border-line bg-panel/60 p-6 transition duration-200 hover:-translate-y-0.5 hover:border-peri"
          >
            {(p.year || p.status) && (
              <span className="text-sm text-mint">{[p.status, p.year].filter(Boolean).join(' · ')}</span>
            )}
            <span className="mt-2 font-display text-xl font-semibold group-hover:text-peri">{p.title}</span>
            <span className="mt-2 text-muted">{p.description}</span>
            {p.tags && (
              <span className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-muted">{t}</span>
                ))}
              </span>
            )}
          </a>
        ))}
      </div>
    </main>
  )
}
