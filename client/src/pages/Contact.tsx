import { useState } from 'react'
import api from '../services/api'

const inputClass =
  'rounded-lg border border-slate-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', website: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.post('/api/messages', form)
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '', website: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="max-w-xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold">
          Contact <span className="text-indigo-600">Me</span>
        </h2>
        <p className="mt-2 text-slate-600">Koi sawal ya kaam ho to message bhejein.</p>

        <form onSubmit={submit} className="mt-8 bg-white rounded-xl shadow-md p-6 flex flex-col gap-3">
          <input className={inputClass} name="name" placeholder="Name" value={form.name} onChange={update} required minLength={2} />
          <input className={inputClass} type="email" name="email" placeholder="Email" value={form.email} onChange={update} required />
          <input className={inputClass} name="subject" placeholder="Subject" value={form.subject} onChange={update} required minLength={2} />
          <textarea className={inputClass} name="message" placeholder="Message (kam az kam 10 characters)" rows={5} value={form.message} onChange={update} required minLength={10} />

          {/* Honeypot: insaan ko nazar nahi aata, bots bhar dete hain */}
          <input
            name="website"
            value={form.website}
            onChange={update}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {status === 'success' && (
            <p className="text-sm text-emerald-700 bg-emerald-100 rounded-lg px-3 py-2">Message bhej diya gaya. Shukriya!</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-700 bg-red-100 rounded-lg px-3 py-2">Message nahi bhej saka. Dobara koshish karein.</p>
          )}

          <button
            disabled={status === 'sending'}
            className="w-fit px-6 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow hover:scale-105 transition disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </section>
    </div>
  )
}