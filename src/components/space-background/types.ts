export interface Nebula {
  baseAngle: number
  baseHue: number
  canvas: HTMLCanvasElement
  distanceFactor: number
  initialOffsetX: number
  initialOffsetY: number
  orbitRadius: number
  size: number
}

export interface SpaceAnimationState {
  backgroundRotation: number
  elapsedMs: number
  isAnimationDisabled: boolean
  mouseX: number
  mouseY: number
  nebulae: Nebula[]
  prefersReducedMotion: boolean
  scrollY: number
  stars: Star[]
  targetMouseX: number
  targetMouseY: number
  targetScrollY: number
}

export interface Star {
  baseAngle: number
  brightness: number
  color: string
  initialOffsetX: number
  initialOffsetY: number
  orbitRadius: number
  phase: number
  radius: number
  rotationFactor: number
  twinkleRate: number
}

export interface ViewportSnapshot {
  dpr: number
  height: number
  isPortrait: boolean
  width: number
}
