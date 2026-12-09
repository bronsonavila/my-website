const REFERENCE_FPS = 60
const MS_PER_SECOND = 1000

const decayPerMsFrom60HzLerp = (alphaAt60Hz: number) => (-Math.log(1 - alphaAt60Hz) * REFERENCE_FPS) / MS_PER_SECOND

export const CONFIG = {
  background: {
    gradientStops: [
      { stop: 0, color: 'rgb(38,26,60)' },
      { stop: 0.25, color: 'rgb(28,20,44)' },
      { stop: 0.5, color: 'rgb(22,16,34)' },
      { stop: 0.75, color: 'rgb(16,12,24)' },
      { stop: 0.9, color: 'rgb(12,12,18)' },
      { stop: 1, color: 'rgb(10,10,14)' }
    ]
  },
  mobileBreakpoint: 640,
  nebulae: {
    baseHue: {
      primary: { min: 220, range: 45 },
      secondary: { min: 28, range: 16 },
      secondaryChance: 0.3
    },
    bitmapSize: 256,
    count: 6,
    gradientStops: [
      { stop: 0, hsla: (hue: number) => `hsla(${hue}, 60%, 24%, 0.024)` },
      { stop: 0.25, hsla: (hue: number) => `hsla(${hue + 6}, 64%, 27%, 0.03)` },
      { stop: 0.55, hsla: (hue: number) => `hsla(${hue + 10}, 66%, 28%, 0.034)` },
      { stop: 0.85, hsla: (hue: number) => `hsla(${hue + 16}, 58%, 22%, 0.015)` },
      { stop: 1, hsla: (hue: number) => `hsla(${hue + 20}, 52%, 18%, 0)` }
    ]
  },
  parallax: { mouse: 7, scroll: 15 },
  performance: {
    debounceResize: 300,
    heightNoiseThreshold: 180,
    maxDeltaMs: 100,
    maxDpr: 2,
    mouseDecayPerMs: decayPerMsFrom60HzLerp(0.006),
    scrollDecayPerMs: decayPerMsFrom60HzLerp(0.01)
  },
  rotationSpeedPerMs: (-0.00004 * REFERENCE_FPS) / MS_PER_SECOND,
  seeds: {
    nebulae: 0x5f3759df,
    stars: 0x1a2b3c4d
  },
  stars: {
    brightnessExponent: 3.2,
    colors: {
      warm: 'rgb(255, 220, 180)',
      warmWhite: 'rgb(255, 246, 232)',
      white: 'rgb(255, 255, 255)'
    },
    maxBrightness: 0.86,
    maxDesktopCount: 650,
    maxRadius: 1.35,
    minBrightness: 0.14,
    minRadius: 0.45,
    mobileDensity: 3000,
    mobileMaxCount: 120,
    mobileMinCount: 60
  }
} as const
