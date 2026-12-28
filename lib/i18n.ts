export type Locale = 'en' | 'es'

export const LOCALES: Locale[] = ['en', 'es']

export const dictionary = {
  en: {
    nav: { work: 'work', about: 'about', contact: 'contact', main: 'Main', language: 'Language', theme: 'Theme', light: 'light', dark: 'dark' },
    hero: {
      meta: [
        { label: 'role', value: ['frontend developer', 'technical creative'] },
        { label: 'study', value: ['information systems eng.', '2nd year'] },
        { label: 'based in', value: ['misiones, argentina', '27.36° s / 55.89° w'] },
      ],
      status: 'status',
      available: 'available for work',
      scroll: '(scroll)',
      tagline: 'translating engineering logic into high-converting digital experiences.',
      title: ['emanuel peralta', 'frontend developer', 'technical creative.'],
    },
    work: {
      index: '(01) index',
      projects: 'projects',
      title: 'selected work',
      live: 'live site',
      technologies: 'Technologies',
    },
    about: {
      label: '(02) about',
      stack: '(03) stack',
      body: [
        '2nd-year Information Systems Engineering student',
        '',
        ' and Certified Front-End Web Developer ',
        '(Silicon Misiones)',
        '. I build fast, scalable and ',
        'aesthetically precise',
        ' digital experiences using AI-assisted workflows.',
      ],
    },
    footer: {
      label: '(04) contact',
      title: ['shall we start', 'a project'],
      crafted: 'crafted with precision in misiones, ar.',
      top: 'back to top',
    },
  },
  es: {
    nav: { work: 'trabajos', about: 'sobre mí', contact: 'contacto', main: 'Principal', language: 'Idioma', theme: 'Tema', light: 'claro', dark: 'oscuro' },
    hero: {
      meta: [
        { label: 'rol', value: ['desarrollador frontend', 'creativo técnico'] },
        { label: 'estudios', value: ['ing. en sistemas de información', '2.º año'] },
        { label: 'ubicación', value: ['misiones, argentina', '27.36° s / 55.89° o'] },
      ],
      status: 'estado',
      available: 'disponible para proyectos',
      scroll: '(scroll)',
      tagline: 'traduzco la lógica de la ingeniería en experiencias digitales que convierten.',
      title: ['emanuel peralta', 'desarrollador frontend', 'creativo técnico.'],
    },
    work: {
      index: '(01) índice',
      projects: 'proyectos',
      title: 'trabajos selectos',
      live: 'sitio en vivo',
      technologies: 'Tecnologías',
    },
    about: {
      label: '(02) sobre mí',
      stack: '(03) stack',
      body: [
        'Estudiante de 2.º año de Ingeniería en Sistemas de Información',
        '',
        ' y Desarrollador Web Front-End certificado ',
        '(Silicon Misiones)',
        '. Construyo experiencias digitales rápidas, escalables y ',
        'estéticamente precisas',
        ' con flujos de trabajo asistidos por IA.',
      ],
    },
    footer: {
      label: '(04) contacto',
      title: ['¿empezamos', 'un proyecto'],
      crafted: 'hecho con precisión en misiones, ar.',
      top: 'volver arriba',
    },
  },
} as const

export type Dictionary = (typeof dictionary)[Locale]
