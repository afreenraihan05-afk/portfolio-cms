import axios from 'axios'

// Backend ka address .env se aata hai
const base = (import.meta.env.VITE_API_URL || 'http://localhost:5001').replace(/\/api\/?$/, '')
const api = axios.create({ baseURL: base })

api.interceptors.request.use((config) => {
  // Address ke shuru mein /api sirf ek baar ho
  if (config.url && !config.url.startsWith('/api/')) config.url = '/api' + config.url
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = 'Bearer ' + token
  return config
})

export default api
