import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../services/api'

type Project = {
  _id: string
  title: string
  description: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
  published?: boolean
}

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState<Project>()
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    api
      .get('/projects')
      .then((res) => {
        const found = (res.data as Project[]).find((p) => p._id === id && p.published !== false)
        setProject(found)
        setMessage(found ? '' : 'Project not found.')
      })
      .catch(() => setMessage('Could not load the project. Please refresh.'))
  }, [id])

  if (!project) return <p className="p-8 text-center">{message}</p>

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/projects" className="text-indigo-600">Back to projects</Link>
      <h2 className="mt-4 text-3xl font-bold">{project.title}</h2>
      <p className="mt-4 text-slate-700 whitespace-pre-line">{project.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.techStack?.map((t) => (
          <span key={t} className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700">{t}</span>
        ))}
      </div>
      <div className="mt-6 flex gap-4 text-indigo-600">
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo</a>}
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
      </div>
    </div>
  )
}
