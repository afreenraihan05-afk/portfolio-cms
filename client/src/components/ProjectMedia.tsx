import { useState, type FormEvent } from 'react'
import api from '../services/api'

type Props = { projects: { _id: string; title: string }[]; onSaved: () => void }

// Shrink the picture in the browser so it is small enough to store in the database
async function shrink(file: File) {
  const img = await createImageBitmap(file)
  const scale = Math.min(1, 1000 / img.width)
  const canvas = document.createElement('canvas')
  canvas.width = img.width * scale
  canvas.height = img.height * scale
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.7)
}

export default function ProjectMedia({ projects, onSaved }: Props) {
  const [message, setMessage] = useState('')

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setMessage('Saving...')
    try {
      const body: Record<string, unknown> = {}
      const cover = data.get('cover') as File
      const shots = (data.getAll('shots') as File[]).filter((f) => f.size).slice(0, 3)
      const challenges = String(data.get('challenges')).trim()
      if (cover.size) body.image = await shrink(cover)
      if (shots.length) body.screenshots = await Promise.all(shots.map(shrink))
      if (challenges) body.challenges = challenges
      await api.put(`/api/projects/${data.get('id')}`, body)
      form.reset()
      setMessage('Saved.')
      onSaved()
    } catch {
      setMessage('Could not save. Try smaller pictures or log in again.')
    }
  }

  return (
    <form onSubmit={save} className="mt-10 bg-white rounded-xl shadow-md p-6 flex flex-col gap-3">
      <h3 className="text-xl font-semibold">Project images and challenges</h3>
      <label>Project
        <select name="id" required className="block w-full border rounded-lg p-2">
          {projects.map((p) => <option key={p._id} value={p._id}>{p.title}</option>)}
        </select>
      </label>
      <label>Cover image <input type="file" name="cover" accept="image/*" /></label>
      <label>Screenshots (up to 3) <input type="file" name="shots" accept="image/*" multiple /></label>
      <label>Challenges solved <textarea name="challenges" rows={4} className="block w-full border rounded-lg p-2" /></label>
      <button className="w-fit px-6 py-2.5 rounded-lg bg-indigo-600 text-white">Save</button>
      <p>{message}</p>
    </form>
  )
}
