import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import api from '../services/api'

type Project = {
  _id: string
  title: string
  description: string
  techStack: string[]
  liveUrl?: string
  githubUrl?: string
  published: boolean
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tech, setTech] = useState('')
  const [liveUrl, setLiveUrl] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [published, setPublished] = useState(true)

  const token = localStorage.getItem('token')

  function logout() {
    localStorage.removeItem('token')
    navigate('/admin/login')
  }

  async function load() {
    const res = await api.get('/api/projects/all')
    setProjects(res.data)
  }

  useEffect(() => {
    if (token) load().catch(() => logout())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Token na ho to login page par bhej do
  if (!token) return <Navigate to="/admin/login" />

  async function addProject(e: React.FormEvent) {
    e.preventDefault()
    await api.post('/api/projects', {
      title,
      description,
      techStack: tech.split(',').map((t) => t.trim()).filter(Boolean),
      liveUrl,
      githubUrl,
      published,
    })
    setTitle('')
    setDescription('')
    setTech('')
    setLiveUrl('')
    setGithubUrl('')
    load()
  }

  async function togglePublish(p: Project) {
    await api.put(`/api/projects/${p._id}`, { published: !p.published })
    load()
  }

  async function remove(id: string) {
    if (!confirm('Delete this project?')) return
    await api.delete(`/api/projects/${id}`)
    load()
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Admin Dashboard</h2>
        <button onClick={logout} className="border rounded px-4 py-2">Logout</button>
      </div>

      <p className="mb-6 text-gray-600">Total projects: {projects.length}</p>

      <form onSubmit={addProject} className="border rounded-lg p-5 flex flex-col gap-3 mb-10">
        <h3 className="text-xl font-semibold">Add Project</h3>
        <input className="border rounded px-3 py-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea className="border rounded px-3 py-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <input className="border rounded px-3 py-2" placeholder="Tech stack (comma separated: React, Node)" value={tech} onChange={(e) => setTech(e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Live URL" value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="GitHub URL" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
          Published
        </label>
        <button className="bg-blue-600 text-white rounded px-4 py-2 w-fit">Add Project</button>
      </form>

      <div className="flex flex-col gap-3">
        {projects.map((p) => (
          <div key={p._id} className="border rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm text-gray-500">{p.published ? 'Published' : 'Draft'}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => togglePublish(p)} className="border rounded px-3 py-1">
                {p.published ? 'Unpublish' : 'Publish'}
              </button>
              <button onClick={() => remove(p._id)} className="border border-red-500 text-red-600 rounded px-3 py-1">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}