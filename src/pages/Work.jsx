import { projects } from '../data/projects.js'

export default function Work() {
  return (
    <main className="page">
      <h2>Work</h2>
      <ul className="work">
        {projects.map((p) => (
          <li key={p.title}>
            <a href={p.href}>
              <span className="year">{p.year}</span>
              <span className="title">{p.title}</span>
              <span className="desc">{p.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
