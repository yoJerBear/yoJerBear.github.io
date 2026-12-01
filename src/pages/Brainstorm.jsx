import { useState } from 'react'
import { ideas } from '../data/ideas.js'

// Tailwind needs full class names written out, so keep these as literals.
const SIZES = [
  'text-base font-medium md:text-lg',
  'text-xl font-semibold md:text-2xl',
  'text-2xl font-semibold md:text-4xl',
  'text-4xl font-bold md:text-5xl',
  'text-5xl font-extrabold md:text-7xl',
]
const COLORS = ['text-peri', 'text-mint', 'text-peach', 'text-rose', 'text-sun']

// Stable pseudo-random number per (index, key) so layout doesn't jump on re-render.
const rand = (i, k) => {
  const s = Math.sin(i * 9301 + k * 49297) * 233280
  return s - Math.floor(s)
}

export default function Brainstorm() {
  const [open, setOpen] = useState(null)
  const active = open === null ? null : ideas[open]

  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-16">
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Brainstorm</h2>
      <p className="mt-3 max-w-prose text-muted">
        Loose ideas, unfinished on purpose. Hover to freeze one, click to read it.
      </p>

      <div className="cloud mt-10 flex min-h-[55vh] flex-wrap items-center justify-center gap-x-8 gap-y-6 rounded-3xl border border-line/60 bg-panel/30 px-4 py-12">
        {ideas.map((idea, i) => (
          <button
            key={idea.text}
            type="button"
            aria-pressed={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className={`word cursor-pointer leading-tight tracking-tight font-display ${SIZES[idea.size - 1]} ${COLORS[i % COLORS.length]}`}
            style={{
              '--dx': `${Math.round((rand(i, 1) - 0.5) * 40)}px`,
              '--dy': `${Math.round((rand(i, 2) - 0.5) * 36)}px`,
              '--rot': `${((rand(i, 3) - 0.5) * 8).toFixed(1)}deg`,
              '--dur': `${(9 + rand(i, 4) * 9).toFixed(1)}s`,
              '--delay': `${(-rand(i, 5) * 12).toFixed(1)}s`,
            }}
          >
            {idea.text}
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-24 rounded-2xl border border-line bg-panel/60 p-6" aria-live="polite">
        {active ? (
          <>
            <p className="font-display text-xl font-semibold">{active.text}</p>
            <p className="mt-1 text-muted">{active.detail || 'No notes yet. Still just a spark.'}</p>
          </>
        ) : (
          <p className="text-muted">Pick a word to read the idea behind it.</p>
        )}
      </div>
    </main>
  )
}
