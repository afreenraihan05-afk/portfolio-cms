import Seo from './components/Seo'
import ThemeToggle from './components/ThemeToggle'
import About from './pages/About'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import Contact from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <Seo />
      <nav className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-slate-900/95 backdrop-blur text-white">
        <Link to="/" className="text-xl font-bold">
          <span className="text-cyan-400">A</span>freen<span className="text-cyan-400">.</span>
        </Link>
        <div className="flex gap-6 text-sm">
          <Link to="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link to="/projects" className="hover:text-cyan-400 transition">Projects</Link>
          <Link to="/about" className="hover:text-cyan-400 transition">About</Link>
          <Link to="/contact" className="hover:text-cyan-400 transition">Contact</Link>
          <ThemeToggle />
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}