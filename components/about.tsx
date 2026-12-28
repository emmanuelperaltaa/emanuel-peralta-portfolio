'use client'

import { useLocale } from '@/components/locale-provider'
import { Reveal } from '@/components/reveal'
import { STACK } from '@/lib/site'

export function About() {
  const { t } = useLocale()
  const [intro, school, middle, cert, build, accent, outro] = t.about.body

  return (
    <section id="about" aria-labelledby="about-title" className="px-3 py-24 md:px-4 md:py-40">
      <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4">
        <h2 id="about-title" className="px-2 font-mono text-[12px] lowercase text-muted-foreground">
          {t.about.label}
        </h2>
        <Reveal className="col-span-2 px-2 sm:col-span-3">
          <p className="text-[clamp(1.6rem,3.4vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.04em] text-pretty">
            {intro}
            <span className="text-muted-foreground">{school}</span>
            {middle}
            <span className="text-muted-foreground">{cert}</span>
            {build}
            <span className="text-accent">{accent}</span>
            {outro}
          </p>
        </Reveal>
      </div>

      <div className="mt-24 grid grid-cols-2 sm:grid-cols-4 md:mt-32">
        <h3 className="col-span-2 mb-6 px-2 font-mono text-[12px] lowercase text-muted-foreground sm:col-span-4">
          {t.about.stack}
        </h3>
        <ul className="col-span-2 grid grid-cols-2 border-b border-foreground sm:col-span-4 sm:grid-cols-4">
          {STACK.map((item, i) => (
            <li key={item} className="group border-t border-foreground">
              <Reveal delay={(i % 4) * 0.06} y={12}>
                <div className="flex items-baseline justify-between px-2 py-4">
                  <span className="text-xl font-medium tracking-[-0.03em] transition-colors group-hover:text-accent md:text-2xl">
                    {item}
                  </span>
                  <span className="font-mono text-[12px] text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
