'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { MaskLines } from '@/components/mask-lines'
import { Reveal } from '@/components/reveal'
import { PROJECTS, type Project } from '@/lib/site'
import { cn } from '@/lib/utils'

const rowLink =
  'w-fit underline decoration-1 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4'

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { t, locale } = useLocale()
  const hasImage = Boolean(project.image)

  return (
    <Reveal delay={index * 0.08}>
      <article className="group relative border-t border-foreground">
        <div
          aria-hidden="true"
          className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 motion-reduce:transition-none"
        />
        <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 py-5 transition-colors duration-500 group-hover:text-background sm:grid-cols-12 sm:py-7">
          <div
            className={cn(
              'col-span-2 flex items-start gap-4 px-2',
              hasImage ? 'sm:col-span-5' : 'sm:col-span-8',
            )}
          >
            <span className="pt-2 font-mono text-[12px] text-muted-foreground transition-colors group-hover:text-accent">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-[clamp(2rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.045em] lowercase transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
              {project.title}
            </h3>
          </div>

          {project.image ? (
            <figure className="col-span-2 px-2 sm:col-span-4">
              <div className="relative aspect-video overflow-hidden border border-foreground/15 transition-colors duration-500 group-hover:border-background/25">
                <Image
                  src={project.image}
                  alt={project.imageAlt?.[locale] ?? project.title}
                  fill
                  sizes="(min-width: 640px) 30vw, 92vw"
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </div>
            </figure>
          ) : null}

          <div className={cn('col-span-2 px-2 text-sm', hasImage ? 'sm:col-span-3' : 'sm:col-span-4')}>
            <p className="font-mono text-[12px] lowercase opacity-60">{project.kind[locale]}</p>
            <p className="mt-2 max-w-[28ch] leading-snug text-pretty">{project.description[locale]}</p>
            <ul className="mt-3 flex flex-wrap gap-x-3 font-mono text-[12px] lowercase" aria-label={t.work.technologies}>
              {project.tags.map((tag) => (
                <li key={tag}>[{tag}]</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-1 font-mono text-[13px] lowercase">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={rowLink}>
                {t.work.live} <ArrowUpRight aria-hidden="true" className="inline size-3.5" />
              </a>
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={rowLink}>
                  github <ArrowUpRight aria-hidden="true" className="inline size-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function SelectedWork() {
  const { t } = useLocale()
  const count = String(PROJECTS.length).padStart(2, '0')

  return (
    <section id="work" aria-labelledby="work-title" className="px-3 pt-32 pb-24 md:px-4 md:pt-48">
      <div className="mb-10 grid grid-cols-2 items-end sm:grid-cols-4">
        <p className="px-2 font-mono text-[12px] lowercase text-muted-foreground">{t.work.index}</p>
        <p className="px-2 text-right font-mono text-[12px] lowercase text-muted-foreground sm:col-start-4">
          {count} {t.work.projects}
        </p>
      </div>
      <MaskLines
        id="work-title"
        className="mb-12 px-1 text-[clamp(2.6rem,8vw,9rem)] leading-[0.9] font-medium tracking-[-0.055em] lowercase"
        lines={[t.work.title]}
      />
      <div className="border-b border-foreground">
        {PROJECTS.map((project, index) => (
          <ProjectRow key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
