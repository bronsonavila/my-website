'use client'

import { useSyncExternalStore } from 'react'
import { honoluluSky } from '@/lib/ephemeris'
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

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 10_000)

  return () => window.clearInterval(timer)
}
const currentMinute = () => Math.floor(Date.now() / 60_000)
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
