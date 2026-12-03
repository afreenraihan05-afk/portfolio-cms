import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex gap-6 px-6 py-4 border-b">
        <Link to="/" className="font-bold">Portfolio</Link>
        <Link to="/projects">Projects</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="*" element={<p className="p-8 text-center">404 - Page not found</p>} />
      </Routes>
    </BrowserRouter>
  )
}