'use client'

import { motion } from 'framer-motion'
import { LanguageToggle, ThemeToggle } from '@/components/header-controls'
import { LocalTime } from '@/components/local-time'
import { useLocale } from '@/components/locale-provider'

const link =
  'relative w-fit after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4'

export function SiteHeader() {
  const { t } = useLocale()

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 bg-background/85 px-3 backdrop-blur-md md:px-4"
    >
      <nav
        aria-label={t.nav.main}
        className="grid grid-cols-2 items-center gap-y-1 py-3 font-mono text-[13px] lowercase sm:h-12 sm:grid-cols-4 sm:py-0"
      >
        <a href="#home" className="flex items-center gap-2 px-2 font-medium">
          <span aria-hidden="true" className="size-2.5 bg-accent" />
          emanuel peralta
        </a>

        <div className="flex justify-end gap-3 px-2 sm:hidden">
          <a href="#work" className={link}>{t.nav.work}</a>
          <a href="#about" className={link}>{t.nav.about}</a>
          <a href="#contact" className={link}>{t.nav.contact}</a>
        </div>
        <div className="col-span-2 flex justify-between px-2 text-[12px] sm:hidden">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <div className="hidden items-center justify-between px-2 sm:flex">
          <a href="#work" className={link}>{t.nav.work}</a>
          <LanguageToggle />
        </div>
        <div className="hidden items-center justify-between px-2 sm:flex">
          <a href="#about" className={link}>{t.nav.about}</a>
          <ThemeToggle />
        </div>
        <div className="hidden items-center justify-between px-2 sm:flex">
          <a href="#contact" className={link}>{t.nav.contact}</a>
          <LocalTime />
        </div>
      </nav>
    </motion.header>
  )
}
