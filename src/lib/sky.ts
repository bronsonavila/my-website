export const SKY_PAUSED_ATTRIBUTE = 'data-sky-paused'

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
