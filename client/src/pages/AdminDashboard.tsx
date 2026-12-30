import ProjectMedia from '../components/ProjectMedia'
import Inbox from '../components/Inbox'
import ContentManager from '../components/ContentManager'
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

const inputClass =
  'rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tech, setTech] = useState('')
  const [liveUrl, setLiveUrl] = useState('')
  const [githubUrl, setGithubUrl] = useState('')
  const [published, setPublished] = useState(true)
  const [error, setError] = useState('')
  const [editId, setEditId] = useState('')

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

  // Redirect to login if there is no token
  if (!token) return <Navigate to="/admin/login" />

  async function addProject(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    try {
      await api[editId ? 'put' : 'post'](editId ? `/api/projects/${editId}` : '/api/projects', {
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
      setEditId('')
      setPublished(true)
      load()
    } catch {
      setError('Could not add the project. Check the fields.')
    }
  }

  // Fill the form with the selected project
  function startEdit(p: Project) {
    setEditId(p._id)
    setTitle(p.title)
    setDescription(p.description)
    setTech(p.techStack?.join(', ') ?? '')
    setLiveUrl(p.liveUrl ?? '')
    setGithubUrl(p.githubUrl ?? '')
    setPublished(p.published)
    window.scrollTo({ top: 0, behavior: 'smooth' })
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

  const publishedCount = projects.filter((p) => p.published).length

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6 py-10 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
              Admin Dashboard
            </h2>
            <p className="text-slate-300 mt-1">Manage your portfolio content here</p>
          </div>
          <button onClick={logout} className="px-5 py-2 rounded-lg border border-white/40 hover:bg-white/10 transition">
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="bg-white rounded-xl shadow-md p-5 border-t-4 border-cyan-400">
            <p className="text-sm text-slate-500">Total Projects</p>
            <p className="text-3xl font-bold">{projects.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-5 border-t-4 border-emerald-400">
            <p className="text-sm text-slate-500">Published</p>
            <p className="text-3xl font-bold">{publishedCount}</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-5 border-t-4 border-fuchsia-400">
            <p className="text-sm text-slate-500">Drafts</p>
            <p className="text-3xl font-bold">{projects.length - publishedCount}</p>
          </div>
        </div>

        <Inbox projects={projects} />

        {/* Add form */}
        <form onSubmit={addProject} className="mt-8 bg-white rounded-xl shadow-md p-6 flex flex-col gap-3">
          <h3 className="text-xl font-semibold">
            Add <span className="text-indigo-600">Project</span>
          </h3>
          <input className={inputClass} placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <textarea className={inputClass} placeholder="Description" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} required />
          <input className={inputClass} placeholder="Tech stack (comma separated: React, Node)" value={tech} onChange={(e) => setTech(e.target.value)} />
          <div className="grid gap-3 md:grid-cols-2">
            <input className={inputClass} placeholder="Live URL" value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} />
            <input className={inputClass} placeholder="GitHub URL" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
          </div>
          <label className="flex items-center gap-2 text-slate-700">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            Published
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="w-fit px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow hover:scale-105 transition">
            {editId ? 'Save Changes' : 'Add Project'}
          </button>
        </form>

        {/* List */}
        <h3 className="mt-10 mb-4 text-xl font-semibold">
          All <span className="text-indigo-600">Projects</span>
        </h3>
        <div className="flex flex-col gap-3">
          {projects.length === 0 && <p className="text-slate-500">No projects yet.</p>}
          {projects.map((p) => (
            <div key={p._id} className="bg-white rounded-xl shadow-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{p.title}</p>
                <span
                  className={`inline-block mt-1 text-xs font-semibold px-3 py-1 rounded-full ${
                    p.published ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {p.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="flex gap-3">
                <button onClick={() => startEdit(p)} className="px-4 py-2 rounded-lg border border-slate-300 text-sm">Edit</button>
                <button onClick={() => togglePublish(p)} className="px-4 py-2 rounded-lg border border-indigo-300 text-indigo-700 text-sm hover:bg-indigo-50 transition">
                  {p.published ? 'Unpublish' : 'Publish'}
                </button>
                <button onClick={() => remove(p._id)} className="px-4 py-2 rounded-lg border border-red-300 text-red-600 text-sm hover:bg-red-50 transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
        <ProjectMedia projects={projects} onSaved={load} />
        <ContentManager heading="Skills" url="/api/skills" fields={[
          { name: 'name', label: 'Skill name' },
          { name: 'category', label: 'Category', options: ['Frontend', 'Backend', 'Database', 'Tools'] },
        ]} />
        <ContentManager heading="Experience & Education" url="/api/experience" fields={[
          { name: 'type', label: 'Type', options: ['experience', 'education'] },
          { name: 'title', label: 'Title / Degree' },
          { name: 'organization', label: 'Company / Institute' },
          { name: 'startDate', label: 'Start date', type: 'date' },
          { name: 'endDate', label: 'End date (leave empty if ongoing)', type: 'date', optional: true },
          { name: 'description', label: 'Description', optional: true },
        ]} />
      </div>
    </div>
  )
}