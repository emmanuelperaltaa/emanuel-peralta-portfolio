'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

const RAMP = '  ..,:-~=+*#%@'
const FRAME_MS = 1000 / 30
const SUBSTEPS = 2
const DAMPING = 0.986
const WAVE_SPEED_X = 0.42
const RAIN_INTERVAL_MS = 900

export function AsciiField({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const preRef = useRef<HTMLPreElement>(null)
  const probeRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const pre = preRef.current
    const probe = probeRef.current
    if (!wrap || !pre || !probe) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols = 0
    let rows = 0
    let cellW = 7
    let cellH = 12
    let aspect = 0.55
    let waveSpeedY = WAVE_SPEED_X * aspect * aspect
    let current = new Float32Array(0)
    let previous = new Float32Array(0)
    let raf = 0
    let last = 0
    let lastRain = 0
    let visible = true
    const pointer = { x: -1, y: -1, inside: false }

    const measure = () => {
      const rect = probe.getBoundingClientRect()
      cellW = rect.width / 10 || 7
      cellH = rect.height || 12
      aspect = cellW / cellH
      waveSpeedY = WAVE_SPEED_X * aspect * aspect
      cols = Math.max(4, Math.ceil(wrap.clientWidth / cellW))
      rows = Math.max(4, Math.ceil(wrap.clientHeight / cellH))
      current = new Float32Array(cols * rows)
      previous = new Float32Array(cols * rows)
    }

    // Gaussian bump; vertical distance is scaled so drops stay round on screen.
    const drop = (cx: number, cy: number, radius: number, strength: number) => {
      const ry = Math.max(1, Math.round(radius * aspect))
      const x0 = Math.max(1, Math.floor(cx - radius))
      const x1 = Math.min(cols - 2, Math.ceil(cx + radius))
      const y0 = Math.max(1, Math.floor(cy - ry))
      const y1 = Math.min(rows - 2, Math.ceil(cy + ry))
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const dx = (x - cx) / radius
          const dy = (y - cy) / ry
          const d2 = dx * dx + dy * dy
          if (d2 < 1) current[y * cols + x] += strength * Math.exp(-d2 * 3)
        }
      }
    }

    const step = () => {
      for (let y = 1; y < rows - 1; y++) {
        const row = y * cols
        for (let x = 1; x < cols - 1; x++) {
          const i = row + x
          const c = current[i]
          const next =
            2 * c -
            previous[i] +
            WAVE_SPEED_X * (current[i - 1] + current[i + 1] - 2 * c) +
            waveSpeedY * (current[i - cols] + current[i + cols] - 2 * c)
          previous[i] = next * DAMPING
        }
      }
      const swap = current
      current = previous
      previous = swap
    }

    const draw = (t: number) => {
      const time = t * 0.001
      let out = ''
      for (let y = 0; y < rows; y++) {
        const row = y * cols
        for (let x = 0; x < cols; x++) {
          const i = row + x
          let swell =
            Math.sin(x * 0.045 + y * 0.09 + time * 0.6) +
            Math.sin(x * 0.11 - y * 0.05 - time * 0.45) * 0.6
          swell = Math.max(0, (swell + 1.6) / 3.2)
          swell = swell * swell * swell * 0.45

          const h = current[i]
          const slope = x > 0 && x < cols - 1 ? current[i - 1] - current[i + 1] : 0
          const v = swell + Math.abs(h) * 0.55 + Math.max(0, slope) * 0.9
          const index = Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))
          out += RAMP[index]
        }
        if (y < rows - 1) out += '\n'
      }
      pre.textContent = out
    }

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || t - last < FRAME_MS) return
      last = t

      if (t - lastRain > RAIN_INTERVAL_MS) {
        lastRain = t + Math.random() * RAIN_INTERVAL_MS
        drop(Math.random() * cols, Math.random() * rows, 2 + Math.random() * 2, 0.9 + Math.random() * 0.6)
      }
      for (let s = 0; s < SUBSTEPS; s++) step()
      draw(t)
    }

    const toCell = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect()
      return {
        x: (event.clientX - rect.left) / cellW,
        y: (event.clientY - rect.top) / cellH,
        inside:
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom,
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      const cell = toCell(event)
      if (!cell.inside) {
        pointer.inside = false
        return
      }
      if (pointer.inside) {
        const dist = Math.hypot(cell.x - pointer.x, (cell.y - pointer.y) / aspect)
        if (dist > 0.6) drop(cell.x, cell.y, 2.2, Math.min(1.4, 0.25 + dist * 0.12))
      }
      pointer.x = cell.x
      pointer.y = cell.y
      pointer.inside = true
    }

    const onPointerDown = (event: PointerEvent) => {
      const cell = toCell(event)
      if (cell.inside) drop(cell.x, cell.y, 5, 3.2)
    }

    const resizeObserver = new ResizeObserver(() => {
      measure()
      draw(performance.now())
    })
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })

    measure()
    draw(performance.now())
    resizeObserver.observe(wrap)

    if (!reduceMotion) {
      visibilityObserver.observe(wrap)
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('pointerdown', onPointerDown, { passive: true })
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  return (
    <div ref={wrapRef} aria-hidden="true" className={cn('pointer-events-none overflow-hidden', className)}>
      <span
        ref={probeRef}
        className="invisible absolute font-mono text-[11px] leading-[12px] whitespace-pre"
      >
        {'MMMMMMMMMM'}
      </span>
      <pre ref={preRef} className="font-mono text-[11px] leading-[12px] select-none" />
    </div>
  )
}
