import { Router } from 'express'
import { z } from 'zod'
import Project from '../models/Project.js'
import auth from '../middleware/auth.js'

const router = Router()

const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  techStack: z.array(z.string()).optional(),
  category: z.string().optional(),
  image: z.string().optional(), challenges: z.string().optional(), screenshots: z.array(z.string()).max(3).optional(),
  liveUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  published: z.boolean().optional(),
})

// Only published projects come from the API
router.get('/', async (req, res) => {
  const filter = { published: true }
  if (req.query.category) filter.category = String(req.query.category)
  if (req.query.tech) filter.techStack = String(req.query.tech)
  res.json(await Project.find(filter).select('-screenshots').sort({ createdAt: -1 }))
})

// ADMIN: sab projects
router.get('/all', auth, async (req, res) => {
  res.json(await Project.find().sort({ createdAt: -1 }))
})

// PUBLIC: ek project
router.get('/:id', async (req, res) => {
  const p = await Project.findOne({ _id: req.params.id, published: true }).catch(() => null)
  if (!p) return res.status(404).json({ error: 'Not found' })
  res.json(p)
})

router.post('/', auth, async (req, res) => {
  const parsed = projectSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues })
  res.status(201).json(await Project.create(parsed.data))
})

router.put('/:id', auth, async (req, res) => {
  const parsed = projectSchema.partial().safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues })
  const p = await Project.findByIdAndUpdate(req.params.id, parsed.data, { new: true })
  if (!p) return res.status(404).json({ error: 'Not found' })
  res.json(p)
})

router.delete('/:id', auth, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

export default router