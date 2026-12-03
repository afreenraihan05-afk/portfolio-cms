import { useEffect, useState } from 'react'
import api from '../services/api'

type Project = {
  _id: string
  title: string
  description: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/api/projects')
      .then((res) => setProjects(res.data))
      .catch(() => setError('Projects load nahi ho sakay.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="p-8 text-center">Loading...</p>
  if (error) return <p className="p-8 text-center text-red-600">{error}</p>
  if (projects.length === 0) return <p className="p-8 text-center">Abhi koi project nahi.</p>

  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p._id} className="border rounded-lg p-5">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-gray-600">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.techStack?.map((t) => (
                <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-4 text-blue-600">
              {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live</a>}
              {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}