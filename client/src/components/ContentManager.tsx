import { useEffect, useState, type FormEvent } from 'react'
import api from '../services/api'

type Field = { name: string; label: string; type?: string; options?: string[]; optional?: boolean }
type Item = { _id: string; name?: string; category?: string; title?: string; organization?: string }
type Props = { heading: string; url: string; fields: Field[] }

const inputClass = 'rounded-lg border border-slate-300 px-4 py-2.5'

export default function ContentManager({ heading, url, fields }: Props) {
  const [items, setItems] = useState<Item[]>([])
  const [error, setError] = useState('')

  async function load() {
    try {
      setItems((await api.get(url)).data)
    } catch {
      setError('Could not load data.')
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    // Do not send empty fields to the server
    const data = Object.fromEntries([...new FormData(form)].filter(([, v]) => v !== ''))
    try {
      await api.post(url, data)
      form.reset()
      setError('')
      load()
    } catch (err) {
      const r = (err as any).response
      setError(r ? r.status + ' ' + JSON.stringify(r.data) : 'Server not reachable')
    }
  }

  async function remove(id: string) {
    if (!confirm('Delete this item?')) return
    try {
      await api.delete(url + '/' + id)
      load()
    } catch {
      setError('Could not delete.')
    }
  }

  return (
    <div className="mt-10 bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-semibold mb-3">{heading}</h3>
      <form onSubmit={add} className="flex flex-col gap-3">
        {fields.map((f) => (
          <label key={f.name} className="flex flex-col gap-1 text-sm text-slate-600">
            {f.label}
            {f.options ? (
              <select name={f.name} className={inputClass}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input name={f.name} type={f.type ?? 'text'} required={!f.optional} className={inputClass} />
            )}
          </label>
        ))}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-fit px-6 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold">Add</button>
      </form>

      {items.map((i) => (
        <div key={i._id} className="mt-3 flex justify-between gap-3 border-t pt-3">
          <p>{i.name ?? i.title} <span className="text-slate-500">({i.category ?? i.organization})</span></p>
          <button onClick={() => remove(i._id)} className="text-red-600 text-sm">Delete</button>
        </div>
      ))}
    </div>
  )
}
