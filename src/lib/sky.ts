export const SKY_PAUSED_ATTRIBUTE = 'data-sky-paused'

// The hero's opening light. It starts six hours before the fixed late-afternoon moment the hero
// settles on and runs forward to it, so the shadows are seen to swing round and come to rest.
// The light does not follow the visitor's clock.
export const SKY_REST = Date.parse('2026-12-09T16:45:00-10:00')
const SWEEP_MS = 3600
const SWEEP_SPAN_MS = 6 * 3_600_000

let sweepStart: number | null = null
let motionPreference: MediaQueryList | null = null

// How much of the opening sweep is left: 1 as it starts, 0 once it has settled. Client only; the
// sweep starts on the first call, so call it from the first frame drawn.
export function sweepLeft(): number {
  if (typeof window === 'undefined') return 0
  const now = performance.now()

  if (sweepStart === null) {
    motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    sweepStart = motionPreference.matches ? -Infinity : now
  }
  // A live preference change ends the sweep.
  if (motionPreference?.matches) sweepStart = -Infinity
  if (sweepStart === -Infinity) return 0

  return Math.max(0, 1 - (now - sweepStart) / SWEEP_MS)
}

// The moment the sweep is showing, in milliseconds since the epoch.
export function sweepMoment(left: number): number {
  // Ease in and out: the light leaves its start gently instead of at full speed, then settles.
  const eased = left * left * (3 - 2 * left)

  return SKY_REST - SWEEP_SPAN_MS * eased * eased
}

// Pausing the hero's WebGL loop, e.g. while a photo lightbox covers it.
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
