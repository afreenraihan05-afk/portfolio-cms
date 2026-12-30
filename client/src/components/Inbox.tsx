import { useEffect, useState } from 'react'
import api from '../services/api'

type Message = { _id: string; name: string; email: string; subject: string; message: string; createdAt: string }
type Props = { projects: { title: string; updatedAt?: string }[] }

export default function Inbox({ projects }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [error, setError] = useState('')

  const load = () =>
    api.get('/api/messages').then((res) => setMessages(res.data)).catch(() => setError('Could not load messages.'))

  useEffect(() => {
    load()
  }, [])

  async function remove(id: string) {
    if (!confirm('Delete this message?')) return
    await api.delete(`/api/messages/${id}`).catch(() => setError('Could not delete the message.'))
    load()
  }

  // Latest project changes and messages together
  const activity = [
    ...projects.map((p) => ({ text: `Project updated: ${p.title}`, date: p.updatedAt ?? '' })),
    ...messages.map((m) => ({ text: `Message from ${m.name}`, date: m.createdAt })),
  ].filter((a) => a.date).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)

  return (
    <div className="mt-8 bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-semibold">Recent activity</h3>
      {activity.map((a) => (
        <p key={a.text + a.date} className="mt-2 text-sm">{a.text} ({new Date(a.date).toLocaleDateString()})</p>
      ))}
      <h3 className="mt-6 text-xl font-semibold">Messages ({messages.length})</h3>
      {error && <p className="text-red-600">{error}</p>}
      <div className="max-h-80 overflow-y-auto">
        {messages.map((m) => (
          <div key={m._id} className="mt-3 border-t pt-3">
            <p className="font-semibold">{m.subject}</p>
            <p className="text-sm text-slate-500">{m.name} ({m.email})</p>
            <p className="mt-1 break-words">{m.message}</p>
            <button onClick={() => remove(m._id)} className="text-sm text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
