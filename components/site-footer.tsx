'use client'

import { ArrowUpRight } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { MaskLines } from '@/components/mask-lines'
import { Reveal } from '@/components/reveal'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

const link =
  'w-fit underline decoration-1 underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4'

export function SiteFooter() {
  const { t } = useLocale()
  const f = t.footer

  return (
    <footer id="contact" className="px-3 pt-24 pb-4 md:px-4 md:pt-40">
      <p className="mb-8 px-2 font-mono text-[12px] lowercase text-muted-foreground">{f.label}</p>
      <MaskLines
        className="px-1 text-[clamp(2.8rem,10vw,12rem)] leading-[0.88] font-medium tracking-[-0.06em] lowercase"
        lines={[
          f.title[0],
          <span key="project">
            {f.title[1]}
            <span className="text-accent">?</span>
          </span>,
        ]}
      />
      <Reveal delay={0.2} className="mt-12 px-2">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="group inline-flex items-center gap-3 text-[clamp(1.1rem,3vw,2.5rem)] font-medium tracking-[-0.03em] break-all focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:bg-[length:100%_2px]">
            {CONTACT_EMAIL}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-[1em] shrink-0 text-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>
      </Reveal>

      <div className="mt-32 grid grid-cols-2 gap-y-4 border-t border-foreground pt-4 font-mono text-[12px] lowercase sm:grid-cols-4">
        <p className="px-2">© {new Date().getFullYear()} emanuel peralta</p>
        <p className="px-2 text-muted-foreground">{f.crafted}</p>
        <div className="flex gap-4 px-2">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link}>
            linkedin
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>
            github
          </a>
        </div>
        <a href="#home" className={`${link} px-2 sm:justify-self-end`}>
          {f.top} ↑
        </a>
      </div>
    </footer>
  )
}
