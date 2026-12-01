import { NavLink, Route, Routes } from 'react-router-dom'
import { site } from './data/site.js'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import Brainstorm from './pages/Brainstorm.jsx'

const link = ({ isActive }) =>
  `rounded-full px-4 py-1.5 text-sm transition-colors ${
    isActive ? 'bg-white/10 text-text' : 'text-muted hover:text-text'
  }`

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line/60 bg-night/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <NavLink to="/" className="font-display text-lg font-semibold tracking-tight">
            {site.name}
          </NavLink>
          <nav className="flex gap-1">
            <NavLink to="/work" className={link}>Work</NavLink>
            <NavLink to="/brainstorm" className={link}>Brainstorm</NavLink>
          </nav>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/brainstorm" element={<Brainstorm />} />
      </Routes>
    </>
  )
}
