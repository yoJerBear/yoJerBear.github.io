import { useRef, useState } from 'react'
import { ideas } from '../data/ideas.js'

export default function Brainstorm() {
  const board = useRef(null)
  const drag = useRef(null)
  const [pos, setPos] = useState(() =>
    Object.fromEntries(ideas.map((i) => [i.id, { x: i.x, y: i.y }]))
  )
  const [top, setTop] = useState(null)

  const start = (e, idea) => {
    const rect = board.current.getBoundingClientRect()
    const note = e.currentTarget.getBoundingClientRect()
    drag.current = {
      id: idea.id,
      dx: e.clientX - note.left,
      dy: e.clientY - note.top,
      rect,
      w: note.width,
      h: note.height,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
    setTop(idea.id)
  }

  const move = (e) => {
    const d = drag.current
    if (!d) return
    const x = ((e.clientX - d.dx - d.rect.left) / d.rect.width) * 100
    const y = ((e.clientY - d.dy - d.rect.top) / d.rect.height) * 100
    const maxX = 100 - (d.w / d.rect.width) * 100
    const maxY = 100 - (d.h / d.rect.height) * 100
    setPos((p) => ({
      ...p,
      [d.id]: {
        x: Math.min(Math.max(x, 0), maxX),
        y: Math.min(Math.max(y, 0), maxY),
      },
    }))
  }

  const end = () => { drag.current = null }

  return (
    <main className="page wide">
      <h2>Brainstorm</h2>
      <p className="hint">Loose ideas, unfinished on purpose. Drag them around.</p>
      <div className="board" ref={board}>
        {ideas.map((idea) => (
          <div
            key={idea.id}
            className={`note ${idea.size || 'md'}`}
            style={{
              left: `${pos[idea.id].x}%`,
              top: `${pos[idea.id].y}%`,
              transform: `rotate(${idea.tilt || 0}deg)`,
              zIndex: top === idea.id ? 10 : 1,
            }}
            onPointerDown={(e) => start(e, idea)}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={end}
          >
            {idea.text}
          </div>
        ))}
      </div>
    </main>
  )
}
