import { useEffect, useState } from 'react'
import api from '../services/api'

type Skill = { _id: string; name: string; category: string }
type Entry = {
  _id: string
  type: 'experience' | 'education'
  title: string
  organization: string
  startDate: string
  endDate?: string
  description?: string
}

const month = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

export default function About() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [entries, setEntries] = useState<Entry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.get('/skills'), api.get('/experience')])
      .then(([s, e]) => {
        setSkills(s.data)
        setEntries(e.data)
      })
      .catch(() => setError('Could not load this page. Please refresh.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="p-8 text-center">Loading...</p>
  if (error) return <p className="p-8 text-center text-red-600">{error}</p>

  const timeline = (type: Entry['type'], heading: string) => {
    const list = entries
      .filter((e) => e.type === type)
      .sort((a, b) => b.startDate.localeCompare(a.startDate))
    if (list.length === 0) return null
    return (
      <section className="mt-10">
        <h3 className="text-2xl font-semibold">{heading}</h3>
        {list.map((e) => (
          <div key={e._id} className="mt-4 border-l-4 border-indigo-400 pl-4">
            <p className="font-semibold">{e.title}</p>
            <p className="text-slate-600">{e.organization}</p>
            <p className="text-sm text-slate-500">
              {month(e.startDate)} to {e.endDate ? month(e.endDate) : 'present'}
            </p>
            {e.description && <p className="mt-1 text-slate-700">{e.description}</p>}
          </div>
        ))}
      </section>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold">About me</h2>
      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        {['Frontend', 'Backend', 'Database', 'Tools'].map((c) => {
          const list = skills.filter((s) => s.category === c)
          if (list.length === 0) return null
          return (
            <div key={c}>
              <h3 className="font-semibold">{c}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {list.map((s) => (
                  <span key={s._id} className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700">{s.name}</span>
                ))}
              </div>
            </div>
          )
        })}
      </section>
      {timeline('experience', 'Experience')}
      {timeline('education', 'Education')}
    </div>
  )
}
