import { CONFIG } from './config'
import type { Nebula, SpaceAnimationState, Star } from './types'

const TWO_PI = Math.PI * 2

export const advance = (state: SpaceAnimationState, dtMs: number): SpaceAnimationState => {
  const dt = Number.isFinite(dtMs) ? Math.min(Math.max(dtMs, 0), CONFIG.performance.maxDeltaMs) : 0

  if (state.prefersReducedMotion || state.isAnimationDisabled) {
    if (state.mouseX === 0 && state.mouseY === 0 && state.scrollY === 0) {
      return state
    }

    return {
      ...state,
      mouseX: 0,
      mouseY: 0,
      scrollY: 0
    }
  }

  if (dt === 0) return state

  const { mouseDecayPerMs, scrollDecayPerMs } = CONFIG.performance
  const mouseFactor = 1 - Math.exp(-mouseDecayPerMs * dt)
  const scrollFactor = 1 - Math.exp(-scrollDecayPerMs * dt)

  return {
    ...state,
    backgroundRotation: state.backgroundRotation + CONFIG.rotationSpeedPerMs * dt,
    elapsedMs: state.elapsedMs + dt,
    mouseX: state.mouseX + (state.targetMouseX - state.mouseX) * mouseFactor,
    mouseY: state.mouseY + (state.targetMouseY - state.mouseY) * mouseFactor,
    scrollY: state.scrollY + (state.targetScrollY - state.scrollY) * scrollFactor
  }
}

export const createBackgroundGradient = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): CanvasGradient => {
  const holeX = width / 2
  const holeY = height / 2
  const gradient = ctx.createRadialGradient(holeX, holeY, 0, holeX, holeY, Math.max(width, height))

  for (const { stop, color } of CONFIG.background.gradientStops) {
    gradient.addColorStop(stop, color)
  }

  return gradient
}

export const drawBackground = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  parallaxAmount: number,
  gradient?: CanvasGradient
) => {
  ctx.fillStyle = gradient ?? createBackgroundGradient(ctx, width, height)
  ctx.fillRect(-parallaxAmount, -parallaxAmount, width + parallaxAmount * 2, height + parallaxAmount * 2)
}

export const drawNebulaeToContext = (
  ctx: CanvasRenderingContext2D,
  nebulae: Nebula[],
  state: {
    backgroundRotation: number
    height: number
    mouseX: number
    mouseY: number
    scrollY: number
    width: number
  }
) => {
  const holeX = state.width / 2
  const holeY = state.height / 2
  const localScaleAmplitude = 0.015
  const localTranslateAmplitude = 4
  const localScrollAmplitude = 8
  const mouseMagnitude = (Math.abs(state.mouseX) + Math.abs(state.mouseY)) * 0.5

  for (const nebula of nebulae) {
    const distanceFactor = nebula.distanceFactor
    let centerX: number
    let centerY: number

    if (state.backgroundRotation === 0) {
      centerX = holeX + nebula.initialOffsetX
      centerY = holeY + nebula.initialOffsetY
    } else {
      const angle = nebula.baseAngle + state.backgroundRotation / distanceFactor
      centerX = holeX + Math.cos(angle) * nebula.orbitRadius
      centerY = holeY + Math.sin(angle) * nebula.orbitRadius
    }

    const localScale =
      1 +
      mouseMagnitude * (localScaleAmplitude / distanceFactor) +
      state.scrollY * (localScaleAmplitude / distanceFactor)

    const localOffsetX = state.mouseX * (localTranslateAmplitude / distanceFactor)
    const localOffsetY =
      state.mouseY * (localTranslateAmplitude / distanceFactor) +
      state.scrollY * (localScrollAmplitude / distanceFactor)

    const drawDiameter = nebula.size * 2 * localScale
    const halfDiameter = drawDiameter / 2

    ctx.drawImage(
      nebula.canvas,
      centerX + localOffsetX - halfDiameter,
      centerY + localOffsetY - halfDiameter,
      drawDiameter,
      drawDiameter
    )
  }
}

export const drawStarsToContext = (
  ctx: CanvasRenderingContext2D,
  stars: Star[],
  state: {
    backgroundRotation: number
    elapsedMs: number
    height: number
    staticMode: boolean
    width: number
  }
) => {
  const holeX = state.width / 2
  const holeY = state.height / 2
  const margin = 4
  const maxX = state.width + margin
  const maxY = state.height + margin

  let currentColor = ''

  for (const star of stars) {
    let x: number
    let y: number

    if (state.backgroundRotation === 0) {
      x = holeX + star.initialOffsetX
      y = holeY + star.initialOffsetY
    } else {
      const angle = star.baseAngle + state.backgroundRotation * star.rotationFactor
      x = holeX + Math.cos(angle) * star.orbitRadius
      y = holeY + Math.sin(angle) * star.orbitRadius
    }

    if (x < -margin || x > maxX || y < -margin || y > maxY) continue

    const twinkle = state.staticMode ? 1 : 0.84 + 0.16 * Math.sin(star.phase + state.elapsedMs * star.twinkleRate)
    const alpha = Math.min(1, Math.max(0, star.brightness * twinkle))

    if (star.color !== currentColor) {
      currentColor = star.color
      ctx.fillStyle = currentColor
    }

    ctx.globalAlpha = alpha
    ctx.beginPath()
    ctx.arc(x, y, star.radius, 0, TWO_PI)
    ctx.fill()
  }

  ctx.globalAlpha = 1
}
