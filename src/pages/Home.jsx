import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-20 sm:pt-32">
      <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
        {site.intro}
      </h1>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/work"
          className="rounded-full bg-peri px-6 py-2.5 font-medium text-night transition hover:brightness-110"
        >
          See the work
        </Link>
        <Link
          to="/brainstorm"
          className="rounded-full border border-line px-6 py-2.5 transition hover:border-peri hover:text-peri"
        >
          Browse the ideas
        </Link>
      </div>

      {site.skills && (
        <ul className="mt-16 flex flex-wrap gap-2">
          {site.skills.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>
          ))}
        </ul>
      )}

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-muted">
        {site.links.map((l) => (
          <li key={l.label}>
            <a className="underline decoration-line underline-offset-4 transition hover:text-text hover:decoration-peri" href={l.href}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
