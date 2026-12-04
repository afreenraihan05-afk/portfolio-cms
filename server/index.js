import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import projectRoutes from './routes/projects.js'
import messageRoutes from './routes/messages.js'

dotenv.config()
const app = express()

app.use(helmet())

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
  })
)

app.use(express.json())

app.get('/', (req, res) => res.json({ message: 'Portfolio API running' }))

app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/messages', messageRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  res.status(500).json({ error: 'Server error' })
})

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err?.message || err)
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    const port = process.env.PORT || 5000
    app.listen(port, () => console.log('Server running on port ' + port))
  })
  .catch((err) => console.error('DB error:', err.message))