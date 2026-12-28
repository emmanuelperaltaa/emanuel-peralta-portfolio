'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { AsciiField } from '@/components/ascii-field'
import { useLocale } from '@/components/locale-provider'
import { MaskLines } from '@/components/mask-lines'

export function Hero() {
  const { t, locale } = useLocale()
  const h = t.hero
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const fieldY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])

  return (
    <section id="home" ref={ref} className="relative flex min-h-svh flex-col justify-between px-3 pt-12 pb-4 md:px-4">
      <motion.div style={{ y: fieldY }} className="absolute inset-x-0 top-12 bottom-0">
        <AsciiField className="h-full w-full text-foreground/35 [mask-image:radial-gradient(ellipse_75%_70%_at_62%_40%,black_30%,transparent_80%)]" />
      </motion.div>

      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="relative grid grid-cols-2 gap-y-6 pt-8 font-mono text-[12px] lowercase sm:grid-cols-4"
      >
        {h.meta.map((item) => (
          <div key={item.label} className="px-2">
            <dt className="text-muted-foreground">{item.label}</dt>
            {item.value.map((line) => (
              <dd key={line}>{line}</dd>
            ))}
          </div>
        ))}
        <div className="px-2">
          <dt className="text-muted-foreground">{h.status}</dt>
          <dd className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 bg-accent" />
            </span>
            {h.available}
          </dd>
        </div>
      </motion.dl>

      <motion.div style={{ y: titleY }} className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mb-6 grid grid-cols-2 items-end font-mono text-[12px] lowercase sm:grid-cols-4"
        >
          <a href="#work" className="w-fit px-2 hover:text-accent focus-visible:outline-2">
            {h.scroll} ↓
          </a>
          <p className="max-w-xs px-2 text-pretty sm:col-span-2 sm:col-start-3">{h.tagline}</p>
        </motion.div>

        <MaskLines
          key={locale}
          as="h1"
          onMount
          delay={0.1}
          className="px-1 text-[clamp(2.4rem,8.6vw,11rem)] leading-[0.9] font-medium tracking-[-0.055em] lowercase"
          lines={[
            <span key="name">
              {h.title[0]}
              <span className="text-accent">.</span>
            </span>,
            h.title[1],
            <span key="creative">
              <span className="text-muted-foreground">{locale === 'es' ? 'y' : '&'}</span> {h.title[2]}
            </span>,
          ]}
        />
      </motion.div>
    </section>
  )
}
