import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-24 text-center">
      <h1 className="text-5xl font-bold">Hi, I'm Afreen Raihan</h1>
      <p className="mt-4 text-xl text-gray-600">Full Stack Developer</p>
      <p className="mt-2 text-gray-500">I build fast, modern web applications.</p>
      <div className="mt-8 flex gap-4 justify-center">
        <Link to="/projects" className="px-6 py-3 rounded bg-blue-600 text-white">
          View Projects
        </Link>
        <Link to="/contact" className="px-6 py-3 rounded border border-gray-400">
          Contact Me
        </Link>
      </div>
    </section>
  )
}