import type { Locale } from '@/lib/i18n'

export const CONTACT_EMAIL = 'peraltaalvezeemanuel@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/'
export const GITHUB_URL = 'https://github.com/'

type Localized = Record<Locale, string>

export type Project = {
  title: string
  kind: Localized
  description: Localized
  tags: string[]
  liveUrl: string
  githubUrl: string
}

export const PROJECTS: Project[] = [
  {
    title: 'Silicon Misiones App 1',
    kind: { en: 'Frontend App', es: 'App Frontend' },
    description: {
      en: 'Responsive frontend application with mobile-first architecture.',
      es: 'Aplicación frontend responsive con arquitectura mobile-first.',
    },
    tags: ['HTML', 'CSS', 'JS'],
    liveUrl: '#',
    githubUrl: GITHUB_URL,
  },
  {
    title: 'Silicon Misiones App 2',
    kind: { en: 'Web Interface', es: 'Interfaz Web' },
    description: {
      en: 'Dynamic web interface showcasing clean layout logic.',
      es: 'Interfaz web dinámica con una lógica de layout limpia.',
    },
    tags: ['React', 'Tailwind'],
    liveUrl: '#',
    githubUrl: GITHUB_URL,
  },
]

export const STACK = ['React', 'Tailwind', 'Framer', 'v0', 'Vercel', 'Python', 'CapCut', 'UI/UX']
