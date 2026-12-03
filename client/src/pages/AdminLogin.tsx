import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/api/auth/login', { email, password })
      localStorage.setItem('token', res.data.token)
      navigate('/admin')
    } catch {
      setError('Email ya password galat hai.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center px-6">
      <div className="w-full max-w-sm bg-white/10 backdrop-blur border border-white/20 rounded-2xl shadow-2xl p-8 text-white">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 flex items-center justify-center text-xl font-bold">
          AR
        </div>
        <h2 className="mt-4 text-2xl font-bold text-center">Admin Login</h2>
        <p className="mt-1 text-sm text-slate-300 text-center">Sirf owner ke liye</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg bg-white/10 border border-white/20 px-4 py-3 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg bg-white/10 border border-white/20 px-4 py-3 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          {error && <p className="text-sm text-red-300 bg-red-500/20 rounded-lg px-3 py-2">{error}</p>}
          <button
            disabled={loading}
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold shadow-lg hover:scale-[1.02] transition disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}