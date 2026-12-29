import axios from 'axios'

// Backend URL comes from .env
const base = (import.meta.env.VITE_API_URL || 'http://localhost:5001').replace(/\/api\/?$/, '')
const api = axios.create({ baseURL: base })

api.interceptors.request.use((config) => {
  // Make sure /api appears only once
  if (config.url && !config.url.startsWith('/api/')) config.url = '/api' + config.url
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = 'Bearer ' + token
  return config
})

export default api
