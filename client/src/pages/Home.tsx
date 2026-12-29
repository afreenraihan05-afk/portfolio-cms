import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

type Project = { _id: string; title: string; description: string }
type Skill = { _id: string; name: string; category: string }

// Each category has its own color
const colors: Record<string, string> = {
  Frontend: 'bg-cyan-100 text-cyan-700',
  Backend: 'bg-green-100 text-green-700',
  Database: 'bg-emerald-100 text-emerald-700',
  Tools: 'bg-orange-100 text-orange-700',
}

export default function Home() {
  const [featured, setFeatured] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Skills and projects come from the database
  useEffect(() => {
    Promise.all([api.get('/projects'), api.get('/skills')])
      .then(([p, s]) => {
        setFeatured(p.data.slice(0, 3))
        setSkills(s.data)
      })
      .catch(() => setError('Could not load data. Please refresh.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            <p className="text-cyan-400 font-medium tracking-wide">Hello, I'm</p>
            <h1 className="mt-2 text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
              Sughra Afreen
            </h1>
            <h2 className="mt-3 text-2xl font-semibold">Full Stack Developer</h2>
            <p className="mt-4 text-slate-300 max-w-md">
              I build fast, modern websites and web applications with React, Node.js and MongoDB.
            </p>
            <div className="mt-8 flex gap-4 justify-center md:justify-start">
              <Link to="/projects" className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold shadow-lg hover:scale-105 transition">
                View Projects
              </Link>
              <a href="/resume.pdf" download className="px-6 py-3 rounded-lg border border-white/40 hover:bg-white/10 transition">
                Download CV
              </a>
            </div>
          </div>
          <div className="w-48 h-48 md:w-60 md:h-60 rounded-3xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 flex items-center justify-center text-6xl font-bold shadow-2xl rotate-3">
            SA
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <h3 className="text-2xl font-bold"><span className="text-indigo-600">01.</span> About Me</h3>
        <p className="mt-3 text-slate-600 max-w-2xl">
          I am Sughra Afreen, a Full Stack Development Intern at IT-Simplera Solutions. I build responsive web applications with React, Node.js and MongoDB, and I enjoy learning new technologies and turning ideas into working products.
        </p>
      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto px-6 pb-14">
        <h3 className="text-2xl font-bold"><span className="text-indigo-600">02.</span> My Skills</h3>
        {loading && <p className="mt-4 text-slate-500">Loading...</p>}
        {error && <p className="mt-4 text-red-600">{error}</p>}
        <div className="mt-4 flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s._id} className={`px-4 py-2 rounded-full text-sm font-semibold ${colors[s.category]}`}>
              {s.name}
            </span>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <h3 className="text-2xl font-bold"><span className="text-indigo-600">03.</span> Featured Projects</h3>
        {!loading && !error && featured.length === 0 && <p className="mt-4 text-slate-500">No projects yet.</p>}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <Link key={p._id} to={`/projects/${p._id}`} className="bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-xl transition">
              <div className="h-2 bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500" />
              <div className="p-5">
                <h4 className="font-semibold text-lg">{p.title}</h4>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}