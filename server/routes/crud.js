import express from 'express'
import * as authModule from '../middleware/auth.js'

const auth = authModule.default ?? authModule.protect ?? authModule.auth

const handle = (fn) => (req, res) =>
  fn(req, res).catch((err) => res.status(400).json({ message: err.message }))

export default function crud(Model) {
  const router = express.Router()

  router.get('/', handle(async (req, res) => {
    res.json(await Model.find().sort({ createdAt: -1 }))
  }))

  router.post('/', auth, handle(async (req, res) => {
    res.status(201).json(await Model.create(req.body))
  }))

  router.put('/:id', auth, handle(async (req, res) => {
    const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!item) return res.status(404).json({ message: 'Not found' })
    res.json(item)
  }))

  router.delete('/:id', auth, handle(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ message: 'Not found' })
    res.json({ message: 'Deleted' })
  }))

  return router
}