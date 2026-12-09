export const SKY_PAUSED_ATTRIBUTE = 'data-sky-paused'

// The hero's clock. It opens a few hours in the past and runs forward to the present, so the
// shadows and the dateline are seen to move before they settle on the real time in Honolulu.
// `?at=2026-12-09T05:30-10:00` starts the clock at another moment instead, with no sweep, to
// check dawn, dusk and night.
const SWEEP_MS = 3600
const SWEEP_SPAN_MS = 6 * 3_600_000

let sweepStart: number | null = null
let held = 0
let motionPreference: MediaQueryList | null = null

function startSkyClock(): void {
  const at = Date.parse(new URLSearchParams(window.location.search).get('at') ?? '')
  const holding = !Number.isNaN(at)

  if (holding) held = at - Date.now()
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  sweepStart = holding || motionPreference.matches ? -Infinity : performance.now()
}

// How much of the opening sweep is left: 1 as it starts, 0 once the clock shows the present.
function sweepLeft(): number {
  if (sweepStart === null) startSkyClock()
  // A live preference change ends the sweep for both the caption and the WebGL still frame.
  if (motionPreference?.matches) sweepStart = -Infinity

  return Math.max(0, 1 - (performance.now() - (sweepStart ?? 0)) / SWEEP_MS)
}

export function isSkySettled(): boolean {
  return sweepLeft() === 0
}

// The moment the hero is showing, in milliseconds since the epoch. Client only.
export function skyNow(): number {
  // Ease in and out: the clock leaves its start gently instead of at full speed, then settles.
  const left = sweepLeft()
  const eased = left * left * (3 - 2 * left)

  return Date.now() + held - SWEEP_SPAN_MS * eased * eased
}

export function isSkyPaused(): boolean {
  if (typeof document === 'undefined') return false

  const value = document.documentElement.getAttribute(SKY_PAUSED_ATTRIBUTE)

  return value !== null && value !== 'false'
}

export function setSkyPaused(paused: boolean): void {
  if (typeof document === 'undefined') return

  if (paused) {
    document.documentElement.setAttribute(SKY_PAUSED_ATTRIBUTE, '')
  } else {
    document.documentElement.removeAttribute(SKY_PAUSED_ATTRIBUTE)
  }
}
