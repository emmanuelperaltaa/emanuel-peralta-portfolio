'use client'

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { dictionary, type Dictionary, type Locale } from '@/lib/i18n'

const STORAGE_KEY = 'locale'

type LocaleContextValue = { locale: Locale; t: Dictionary; setLocale: (locale: Locale) => void }

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'es') setLocaleState(saved)
    else if (navigator.language.toLowerCase().startsWith('es')) setLocaleState('es')
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }, [])

  return (
    <LocaleContext.Provider value={{ locale, t: dictionary[locale], setLocale }}>{children}</LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider')
  return ctx
}
