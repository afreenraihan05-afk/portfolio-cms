import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="px-6 py-24 text-center">
      <h2 className="text-5xl font-bold">404</h2>
      <p className="mt-3 text-slate-600">This page does not exist.</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-white">Go to home</Link>
    </div>
  )
}
