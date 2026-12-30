import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../services/api'

type Project = {
  title: string
  description: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
  image?: string
  screenshots?: string[]
  challenges?: string
}

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState<Project>()
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    api.get(`/projects/${id}`).then((res) => setProject(res.data)).catch(() => setMessage('Project not found.'))
  }, [id])

  if (!project) return <p className="p-8 text-center">{message}</p>

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/projects" className="text-indigo-600">Back to projects</Link>
      <h2 className="mt-4 text-3xl font-bold">{project.title}</h2>
      {project.image && <img src={project.image} alt={project.title} className="mt-6 w-full rounded-xl" />}
      <p className="mt-4 whitespace-pre-line">{project.description}</p>
      <p className="mt-4 text-indigo-600">{project.techStack?.join(', ')}</p>
      <div className="mt-4 flex gap-4 text-indigo-600">
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo</a>}
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
      </div>
      {project.challenges && (
        <>
          <h3 className="mt-8 text-2xl font-semibold">Challenges solved</h3>
          <p className="mt-2 whitespace-pre-line">{project.challenges}</p>
        </>
      )}
      {project.screenshots?.map((s, i) => (
        <img key={i} src={s} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" className="mt-6 w-full rounded-xl" />
      ))}
    </div>
  )
}
