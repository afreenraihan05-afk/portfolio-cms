import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Title and description for each page
const pages: Record<string, [string, string]> = {
  '/': ['Sughra Afreen | Full Stack Developer', 'Portfolio of Sughra Afreen, a full stack developer.'],
  '/projects': ['Projects | Sughra Afreen', 'Web projects built by Sughra Afreen.'],
  '/about': ['About | Sughra Afreen', 'Skills, experience and education of Sughra Afreen.'],
  '/contact': ['Contact | Sughra Afreen', 'Send a message to Sughra Afreen.'],
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const key = pathname.startsWith('/projects/') ? '/projects' : pathname
    const [title, description] = pages[key] ?? pages['/']
    document.title = title
    const set = (selector: string, value: string) =>
      document.querySelector(selector)?.setAttribute('content', value)
    set('meta[name="description"]', description)
    set('meta[property="og:title"]', title)
    set('meta[property="og:description"]', description)
  }, [pathname])

  return null
}
