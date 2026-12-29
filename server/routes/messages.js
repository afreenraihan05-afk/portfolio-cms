import nodemailer from 'nodemailer'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { z } from 'zod'
import Message from '../models/Message.js'
import auth from '../middleware/auth.js'

const router = Router()

// Spam protection: 5 messages per 15 minutes per IP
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

  // Honeypot: bots fill this hidden field, so report success without saving
  if (parsed.data.website) return res.status(201).json({ message: 'Sent' })

  const { name, email, subject, message } = parsed.data
  await Message.create({ name, email, subject, message })

  // Email the owner. The message stays saved even if the email fails
  try {
    const mailer = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    })
    await mailer.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Portfolio message: ${subject}`,
      text: `From: ${name} (${email})\n\n${message}`,
    })
  } catch (err) {
    console.error('Email error:', err.message)
  }
  res.status(201).json({ message: 'Sent' })
})

// ADMIN: list all messages
router.get('/', auth, async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }))
})

// ADMIN: delete
router.delete('/:id', auth, async (req, res) => {
  await Message.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

export default router