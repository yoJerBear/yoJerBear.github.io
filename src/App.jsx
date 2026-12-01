import { NavLink, Route, Routes } from 'react-router-dom'
import { site } from './data/site.js'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import Brainstorm from './pages/Brainstorm.jsx'

export default function App() {
  return (
    <>
      <header className="bar">
        <NavLink to="/" className="name">{site.name}</NavLink>
        <nav>
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/brainstorm">Brainstorm</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/brainstorm" element={<Brainstorm />} />
      </Routes>
    </>
  )
}
