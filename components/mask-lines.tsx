'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

type MaskLinesProps = {
  lines: ReactNode[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  id?: string
  className?: string
  delay?: number
  onMount?: boolean
}

const ease = [0.76, 0, 0.24, 1] as const

const line: Variants = {
  hidden: { y: '110%' },
  shown: (i: number) => ({ y: '0%', transition: { duration: 1.1, delay: i, ease } }),
}

export function MaskLines({ lines, as = 'h2', id, className, delay = 0, onMount = false }: MaskLinesProps) {
  const Tag = motion[as]
  const trigger = onMount
    ? { animate: 'shown' }
    : { whileInView: 'shown', viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <Tag id={id} className={className} initial="hidden" {...trigger}>
      {lines.map((content, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className="block" variants={line} custom={delay + i * 0.09}>
            {content}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
