'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { useLocale } from '@/components/locale-provider'
import { LOCALES } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const option =
  'transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:text-foreground aria-pressed:underline aria-pressed:decoration-accent aria-pressed:decoration-2 aria-pressed:underline-offset-4'

const subscribe = () => () => {}
const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false)

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()

  return (
    <div role="group" aria-label={t.nav.language} className={cn('flex items-center gap-1.5 text-muted-foreground', className)}>
      {LOCALES.map((code, i) => (
        <span key={code} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true">/</span>}
          <button type="button" aria-pressed={locale === code} onClick={() => setLocale(code)} className={option}>
            {code}
          </button>
        </span>
      ))}
    </div>
  )
}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const { t } = useLocale()
  const mounted = useMounted()
  const active = mounted ? resolvedTheme : undefined

  return (
    <div role="group" aria-label={t.nav.theme} className={cn('flex items-center gap-1.5 text-muted-foreground', className)}>
      {(['light', 'dark'] as const).map((mode, i) => (
        <span key={mode} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden="true">/</span>}
          <button type="button" aria-pressed={active === mode} onClick={() => setTheme(mode)} className={option}>
            {t.nav[mode]}
          </button>
        </span>
      ))}
    </div>
  )
}
