import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import Message from '../models/Message.js'
import auth from '../middleware/auth.js'

const router = Router()

// Spam rokne ke liye: 5 messages / 15 minute per IP
const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 })

const messageSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(2).max(150),
  message: z.string().min(10).max(2000),
  website: z.string().optional(), // honeypot field
})

// PUBLIC: contact form submit
router.post('/', contactLimiter, async (req, res) => {
  const parsed = messageSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' })

  // Honeypot: bots is hidden field ko bhar dete hain. Chupke se success dikha do, save na karo.
  if (parsed.data.website) return res.status(201).json({ message: 'Sent' })

  const { name, email, subject, message } = parsed.data
  await Message.create({ name, email, subject, message })
  res.status(201).json({ message: 'Sent' })
})

// ADMIN: sab messages
router.get('/', auth, async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }))
})

// ADMIN: delete
router.delete('/:id', auth, async (req, res) => {
  await Message.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

export default router