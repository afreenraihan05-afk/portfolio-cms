import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import helmet from 'helmet'
import authRoutes from './routes/auth.js'
import projectRoutes from './routes/projects.js'
import messageRoutes from './routes/messages.js'
import crud from './routes/crud.js'
import Skill from './models/Skill.js'
import Experience from './models/Experience.js'

try { process.loadEnvFile() } catch {}
const app = express()

// Vercel proxy ke peeche hai, rate limit ke liye zaroori
app.set('trust proxy', 1)

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || true }))
app.use(express.json({ limit: '4mb' }))

// Serverless: DB connection cache karo, har request par dobara na jodo
let connection = null
async function connectDB() {
  if (mongoose.connection.readyState === 1) return
  if (!connection) {
    connection = mongoose
      .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
      .catch((err) => {
        connection = null // agli request par dobara koshish ho
        throw err
      })
  }
  await connection
}

app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (err) {
    console.error('DB error:', err.message)
    res.status(500).json({ error: 'Database connection failed' })
  }
})

app.get('/', (req, res) => res.json({ message: 'Portfolio API running' }))
app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/messages', messageRoutes)
app.use('/api/skills', crud(Skill))
app.use('/api/experience', crud(Experience))

app.use((req, res) => res.status(404).json({ error: 'Route not found' }))

app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  res.status(500).json({ error: 'Server error' })
})

// Local development me server chalao (Vercel par nahi)
if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000
  app.listen(port, () => console.log('Server running on port ' + port))
}

export default app