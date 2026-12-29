import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  // The browser remembers the last choice
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button onClick={() => setDark(!dark)} className="hover:text-cyan-400">
      {dark ? 'Light' : 'Dark'}
    </button>
  )
}
