'use client'

import { motion } from 'framer-motion'

const COLUMNS = [0, 1, 2, 3]

export function SwissGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] px-3 md:px-4">
      <div className="grid h-full grid-cols-2 sm:grid-cols-4">
        {COLUMNS.map((col) => (
          <motion.div
            key={col}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.4, delay: 0.1 + col * 0.12, ease: [0.76, 0, 0.24, 1] }}
            className="origin-top border-l border-line last:border-r max-sm:[&:nth-child(2)]:border-r max-sm:[&:nth-child(n+3)]:hidden"
          />
        ))}
      </div>
    </div>
  )
}
