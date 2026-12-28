'use client'

import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  timeZone: 'America/Argentina/Buenos_Aires',
})

export function LocalTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="hidden tabular-nums whitespace-nowrap md:inline" suppressHydrationWarning>
      {time ?? '--:--:--'} <span className="text-muted-foreground">art</span>
    </span>
  )
}
