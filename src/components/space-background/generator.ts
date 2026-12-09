import { CONFIG } from './config'
import type { Nebula, Star } from './types'

const TWO_PI = Math.PI * 2

export const createPrng = (seed: number): (() => number) => {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const createNebulaBitmap = (baseHue: number): HTMLCanvasElement => {
  const bitmapSize = CONFIG.nebulae.bitmapSize
  const half = bitmapSize / 2
  const canvas = document.createElement('canvas')

  canvas.width = bitmapSize
  canvas.height = bitmapSize

  const ctx = canvas.getContext('2d')

  if (ctx) {
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half)

    for (const { stop, hsla } of CONFIG.nebulae.gradientStops) {
      gradient.addColorStop(stop, hsla(baseHue))
    }

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, bitmapSize, bitmapSize)
  }

  return canvas
}

export const generateNebulae = (width: number, height: number, existingCanvases?: HTMLCanvasElement[]): Nebula[] => {
  const rand = createPrng(CONFIG.seeds.nebulae)
  const span = Math.max(width, height)
  const nebulae: Nebula[] = []

  for (let i = 0; i < CONFIG.nebulae.count; i++) {
    const baseAngle = rand() * TWO_PI
    const orbitRadius = span * (0.18 + rand() * 0.36)
    const distanceFactor = 0.5 + 0.5 * (orbitRadius / (span * 0.54))
    const size = span * (0.16 + rand() * 0.24)
    const initialOffsetX = Math.cos(baseAngle) * orbitRadius
    const initialOffsetY = Math.sin(baseAngle) * orbitRadius

    const { primary, secondary, secondaryChance } = CONFIG.nebulae.baseHue
    const usePrimary = rand() > secondaryChance
    const baseHue = usePrimary ? primary.min + rand() * primary.range : secondary.min + rand() * secondary.range

    const canvas = existingCanvases?.[i] ?? createNebulaBitmap(baseHue)

    nebulae.push({
      baseAngle,
      baseHue,
      canvas,
      distanceFactor,
      initialOffsetX,
      initialOffsetY,
      orbitRadius,
      size
    })
  }

  return nebulae
}

const pickStarColor = (value: number): string => {
  if (value < 0.65) return CONFIG.stars.colors.white
  if (value < 0.85) return CONFIG.stars.colors.warmWhite
  return CONFIG.stars.colors.warm
}

export const generateStars = (width: number, height: number, isMobile = width < CONFIG.mobileBreakpoint): Star[] => {
  if (width <= 0 || height <= 0) return []

  const rand = createPrng(CONFIG.seeds.stars)
  const area = width * height
  const halfWidth = width / 2
  const halfHeight = height / 2
  const stars: Star[] = []

  let starCount: number
  let maxRadius = 0

  if (isMobile) {
    const target = Math.round(area / CONFIG.stars.mobileDensity)
    starCount = Math.max(CONFIG.stars.mobileMinCount, Math.min(CONFIG.stars.mobileMaxCount, target))
  } else {
    const starDensity = width >= 1280 ? 7500 : width >= 768 ? 9000 : 11000
    maxRadius = Math.hypot(width, height) * 0.55
    const diskArea = Math.PI * maxRadius * maxRadius
    const visibleTarget = Math.floor(area / starDensity)
    starCount = Math.min(CONFIG.stars.maxDesktopCount, Math.max(120, Math.round(visibleTarget * (diskArea / area))))
  }

  const brightnessRange = CONFIG.stars.maxBrightness - CONFIG.stars.minBrightness
  const radiusRange = CONFIG.stars.maxRadius - CONFIG.stars.minRadius

  for (let i = 0; i < starCount; i++) {
    let initialOffsetX: number
    let initialOffsetY: number
    let orbitRadius: number
    let baseAngle: number

    if (isMobile) {
      const padding = 4
      const x = padding + rand() * Math.max(1, width - padding * 2)
      const y = padding + rand() * Math.max(1, height - padding * 2)
      initialOffsetX = x - halfWidth
      initialOffsetY = y - halfHeight
      orbitRadius = Math.hypot(initialOffsetX, initialOffsetY)
      baseAngle = Math.atan2(initialOffsetY, initialOffsetX)
    } else {
      baseAngle = rand() * TWO_PI
      orbitRadius = Math.sqrt(rand()) * maxRadius
      initialOffsetX = Math.cos(baseAngle) * orbitRadius
      initialOffsetY = Math.sin(baseAngle) * orbitRadius
    }

    // Power-law brightness distribution: many faint pinpoint stars, few bright anchors.
    const powerSample = Math.pow(rand(), CONFIG.stars.brightnessExponent)
    const brightness = CONFIG.stars.minBrightness + powerSample * brightnessRange
    const radius = CONFIG.stars.minRadius + Math.pow(powerSample, 0.65) * radiusRange
    const color = pickStarColor(rand())

    const normalizedRadius = maxRadius > 0 ? orbitRadius / maxRadius : 0.5
    const distanceFactor = 0.65 + 0.55 * normalizedRadius
    const isFast = rand() < 0.1
    const rotationFactor = (isFast ? 1.1 : 1) / distanceFactor

    stars.push({
      baseAngle,
      brightness,
      color,
      initialOffsetX,
      initialOffsetY,
      orbitRadius,
      phase: rand() * TWO_PI,
      radius,
      rotationFactor,
      twinkleRate: 0.00045 + rand() * 0.00045
    })
  }

  // Group by color so the renderer switches fillStyle at most once per tone.
  stars.sort((a, b) => (a.color < b.color ? -1 : a.color > b.color ? 1 : 0))

  return stars
}
