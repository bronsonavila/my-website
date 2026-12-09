'use client'

import { useSyncExternalStore } from 'react'
import { honoluluSky } from '@/lib/ephemeris'
import { isSkySettled, skyNow } from '@/lib/sky'
import { cn } from '@/lib/utils'

// The dateline for the hero: the time in Honolulu and where its light is coming from.
// It exists only on the client, so the server and the first client render both leave it empty.

const COMPASS = [
  ['N', 'north'],
  ['NNE', 'north-northeast'],
  ['NE', 'northeast'],
  ['ENE', 'east-northeast'],
  ['E', 'east'],
  ['ESE', 'east-southeast'],
  ['SE', 'southeast'],
  ['SSE', 'south-southeast'],
  ['S', 'south'],
  ['SSW', 'south-southwest'],
  ['SW', 'southwest'],
  ['WSW', 'west-southwest'],
  ['W', 'west'],
  ['WNW', 'west-northwest'],
  ['NW', 'northwest'],
  ['NNW', 'north-northwest']
] as const

const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Pacific/Honolulu' })

// The minute on show. It runs with the hero's opening sweep, frame by frame, then keeps real time.
let shownMinute: number | null = null

const subscribe = (onChange: () => void) => {
  let frame = 0
  let timer = 0

  const update = () => {
    const minute = Math.floor(skyNow() / 60_000)
    if (minute === shownMinute) return
    shownMinute = minute
    onChange()
  }

  const tick = () => {
    update()
    if (isSkySettled()) timer = window.setInterval(update, 10_000)
    else frame = requestAnimationFrame(tick)
  }

  frame = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(frame)
    window.clearInterval(timer)
  }
}
const currentMinute = () => shownMinute
const noMinute = () => null

function reading(date: Date) {
  const { sun, moon } = honoluluSky(date)
  const body = sun.altitude >= 0 ? sun : moon
  const [short, long] = COMPASS[Math.round(body.azimuth / 22.5) % 16]
  const degrees = Math.round(body.altitude)

  if (sun.altitude >= 89.5) return { short: 'Sun overhead', long: 'The sun is directly overhead.' }
  if (sun.altitude >= 0) {
    return {
      short: `Sun ${degrees}° ${short}`,
      long: `The sun is ${degrees} degrees above the horizon, to the ${long}.`
    }
  }
  if (sun.altitude > -6) return sun.azimuth < 180 ? { short: 'Dawn', long: 'Dawn.' } : { short: 'Dusk', long: 'Dusk.' }
  if (moon.altitude > 0) {
    return {
      short: `Moon ${degrees}° ${short}`,
      long: `The moon is ${degrees} degrees above the horizon, to the ${long}.`
    }
  }

  return { short: 'Night', long: 'Night.' }
}

export function SkyCaption({ className }: { className?: string }) {
  const minute = useSyncExternalStore(subscribe, currentMinute, noMinute)
  const date = minute === null ? null : new Date(minute * 60_000)
  const time = date && clock.format(date)
  const sky = date && reading(date)

  return (
    <p
      className={cn(
        'label min-h-5 transition-opacity duration-1000 motion-reduce:transition-none',
        !sky && 'opacity-0',
        className
      )}
    >
      {sky && (
        <>
          <span aria-hidden="true">
            Honolulu {time} · {sky.short}
          </span>
          <span className="sr-only">
            Honolulu, {time}. {sky.long}
          </span>
        </>
      )}
    </p>
  )
}
