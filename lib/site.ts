import type { Locale } from '@/lib/i18n'

export const CONTACT_EMAIL = 'emanuelperaltaalvez@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/emanuel-peralta-alvez-56057b350/'
export const GITHUB_URL = 'https://github.com/emmanuelperaltaa'
export const SILICON_MISIONES_GITHUB_URL = 'https://github.com/emmanuelperaltaa/entrega-tareas-silicon-misiones'

type Localized = Record<Locale, string>

export type Project = {
  title: string
  kind: Localized
  description: Localized
  tags: string[]
  liveUrl: string
  githubUrl?: string
  image?: string
  imageAlt?: Localized
}

export const PROJECTS: Project[] = [
  {
    title: 'Distribuidora Aconcagua',
    kind: { en: 'Wholesale Landing', es: 'Landing Mayorista' },
    description: {
      en: 'Wholesale site for beauty, personal care and home brands — BIC, Issue, Algabo, Go To Be, Duracell — shipping across northeastern Argentina.',
      es: 'Sitio mayorista de marcas de belleza, cuidado personal y hogar — BIC, Issue, Algabo, Go To Be, Duracell — con envíos a todo el Nordeste argentino.',
    },
    tags: ['Next.js', 'Vercel'],
    liveUrl: 'https://distribuidora-aconcagua.vercel.app',
    image: '/projects/distribuidora-aconcagua.webp',
    imageAlt: {
      en: 'Preview of the Distribuidora Aconcagua wholesale site showing its product collage and headline.',
      es: 'Vista previa del sitio mayorista Distribuidora Aconcagua con su collage de productos y titular.',
    },
  },
  {
    title: 'atenea',
    kind: { en: 'Aesthetic Center Site', es: 'Sitio de Centro de Estética' },
    description: {
      en: 'Site for an aesthetic center in Posadas: treatments, studio story, testimonials and WhatsApp booking with a calm, editorial feel.',
      es: 'Sitio de un centro de estética en Posadas: tratamientos, estudio, testimonios y reserva por WhatsApp con una identidad editorial y calma.',
    },
    tags: ['HTML', 'CSS', 'Vercel'],
    liveUrl: 'https://atenea-nine.vercel.app/atenea/index.html',
    image: '/projects/atenea.webp',
    imageAlt: {
      en: 'Preview of the atenea aesthetic center site with its spa photo and wordmark.',
      es: 'Vista previa del sitio del centro de estética atenea con su foto de spa y logotipo.',
    },
  },
  {
    title: 'Silicon Misiones App 1',
    kind: { en: 'Frontend App', es: 'App Frontend' },
    description: {
      en: 'Responsive frontend application with mobile-first architecture.',
      es: 'Aplicación frontend responsive con arquitectura mobile-first.',
    },
    tags: ['HTML', 'CSS', 'JS'],
    liveUrl: '#',
    githubUrl: SILICON_MISIONES_GITHUB_URL,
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
    githubUrl: SILICON_MISIONES_GITHUB_URL,
  },
]

export const STACK = ['React', 'Tailwind', 'Framer', 'v0', 'Vercel', 'Python', 'CapCut', 'UI/UX']
