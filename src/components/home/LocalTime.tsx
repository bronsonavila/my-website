'use client'

import { useEffect, useState } from 'react'

const format = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: 'Pacific/Honolulu'
})

// Honolulu time, refreshed each minute. The slot keeps its width before hydration so nothing shifts.
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()))

    tick()

    const id = window.setInterval(tick, 15_000)

    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="inline-block min-w-[8ch] tabular-nums">
      {time ? <time suppressHydrationWarning>{time} HST</time> : <span aria-hidden="true">&nbsp;</span>}
    </span>
  )
}
