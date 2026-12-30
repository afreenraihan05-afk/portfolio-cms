import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../services/api'

type Project = {
  _id: string
  title: string
  description: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string; image?: string
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tech, setTech] = useState('All')

  // Build the filter buttons from the tech stacks of all projects
  const techs = ['All', ...new Set(projects.flatMap((p) => p.techStack ?? []))]
  const shown = tech === 'All' ? projects : projects.filter((p) => p.techStack?.includes(tech))

  useEffect(() => {
    api
      .get('/projects')
      .then((res) => setProjects(res.data))
      .catch(() => setError('Could not load projects.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold">
          My <span className="text-indigo-600">Projects</span>
        </h2>

        {loading && <p className="mt-6 text-slate-500">Loading...</p>}
        {error && <p className="mt-6 text-red-600">{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="mt-6 text-slate-500">No projects yet.</p>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {techs.map((t) => (
            <button
              key={t}
              onClick={() => setTech(t)}
              className={`px-3 py-1 rounded-full text-sm ${t === tech ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-700'}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {shown.map((p) => (
            <article key={p._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 hover:shadow-xl transition">
              <div className="h-2 bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500" />
              {p.image && <img src={p.image} alt={p.title} loading="lazy" className="w-full h-48 object-cover" />}<div className="p-6">
                <h3 className="text-xl font-semibold"><Link to={`/projects/${p._id}`} className="hover:text-indigo-600">{p.title}</Link></h3>
                <p className="mt-2 text-slate-600">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.techStack?.map((t) => (
                    <span key={t} className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-3">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition">
                      Live Demo
                    </a>
                  )}
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border border-slate-300 text-sm hover:bg-slate-100 transition">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}