import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

export default function Home() {
  return (
    <main className="page home">
      <h1>{site.intro}</h1>
      <p className="links">
        <Link to="/work">See the work</Link>
        <Link to="/brainstorm">Browse the ideas</Link>
        {site.links.map((l) => (
          <a key={l.label} href={l.href}>{l.label}</a>
        ))}
      </p>
    </main>
  )
}
