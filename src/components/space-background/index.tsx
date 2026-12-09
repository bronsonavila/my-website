'use client'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { isSkyPaused, SKY_PAUSED_ATTRIBUTE } from '@/lib/sky'
import { useEffect, useRef, useState } from 'react'
import { CONFIG } from './config'
import { generateNebulae, generateStars } from './generator'
import { advance, createBackgroundGradient, drawBackground, drawNebulaeToContext, drawStarsToContext } from './renderer'
import type { SpaceAnimationState, ViewportSnapshot } from './types'

export { advance }

const SpaceBackground = ({ onReady }: { onReady?: () => void }) => {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [isReady, setIsReady] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onReadyRef = useRef(onReady)
  const syncReducedMotionRef = useRef<((reduced: boolean) => void) | null>(null)

  const animationState = useRef<SpaceAnimationState>({
    backgroundRotation: 0,
    elapsedMs: 0,
    isAnimationDisabled: false,
    mouseX: 0,
    mouseY: 0,
    nebulae: [],
    prefersReducedMotion: false,
    scrollY: 0,
    stars: [],
    targetMouseX: 0,
    targetMouseY: 0,
    targetScrollY: 0
  })

  const lastViewport = useRef<ViewportSnapshot>({ dpr: 1, height: 0, isPortrait: true, width: 0 })

  // Stable max scroll used to normalize parallax so small visual viewport
  // changes (mobile browser navbar show/hide) do not shift the background.
  const stableMaxScroll = useRef(1)

  useEffect(() => {
    onReadyRef.current = onReady
  }, [onReady])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      onReadyRef.current?.()
      return
    }

    let rafId: number | null = null
    let lastTimestamp: number | null = null
    let resizeTimer: ReturnType<typeof setTimeout> | null = null
    let cssWidth = 0
    let cssHeight = 0
    let currentDpr = 1
    let bgGradient: CanvasGradient | null = null
    let nebulaCanvases: HTMLCanvasElement[] | undefined
    let lastMouseTime = 0

    const measureViewport = () => {
      const rect = canvas.getBoundingClientRect()
      const width = Math.round(rect.width) || window.innerWidth
      const height = Math.round(rect.height) || window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.performance.maxDpr)

      return { dpr, height, width }
    }

    const sizeCanvas = (width: number, height: number, dpr: number) => {
      cssWidth = width
      cssHeight = height
      currentDpr = dpr
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      bgGradient = createBackgroundGradient(ctx, width, height)
    }

    const initScene = (width: number, height: number, isMobile: boolean) => {
      const nebulae = generateNebulae(width, height, nebulaCanvases)
      nebulaCanvases = nebulae.map((nebula) => nebula.canvas)
      const stars = generateStars(width, height, isMobile)

      animationState.current = {
        ...animationState.current,
        backgroundRotation: 0,
        elapsedMs: 0,
        mouseX: 0,
        mouseY: 0,
        nebulae,
        scrollY: 0,
        stars,
        targetMouseX: 0,
        targetMouseY: 0,
        targetScrollY: 0
      }
    }

    const renderFrame = () => {
      const state = animationState.current
      const staticMode = state.prefersReducedMotion || state.isAnimationDisabled
      const parallaxPadding = CONFIG.parallax.mouse + CONFIG.parallax.scroll
      const offsetX = staticMode ? 0 : -state.mouseX * CONFIG.parallax.mouse
      const offsetY = staticMode ? 0 : -state.mouseY * CONFIG.parallax.mouse + state.scrollY * CONFIG.parallax.scroll

      ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0)
      ctx.clearRect(0, 0, cssWidth, cssHeight)

      ctx.save()
      ctx.translate(offsetX, offsetY)

      drawBackground(ctx, cssWidth, cssHeight, parallaxPadding, bgGradient ?? undefined)

      drawNebulaeToContext(ctx, state.nebulae, {
        backgroundRotation: state.backgroundRotation,
        height: cssHeight,
        mouseX: staticMode ? 0 : state.mouseX,
        mouseY: staticMode ? 0 : state.mouseY,
        scrollY: staticMode ? 0 : state.scrollY,
        width: cssWidth
      })

      drawStarsToContext(ctx, state.stars, {
        backgroundRotation: state.backgroundRotation,
        elapsedMs: staticMode ? 0 : state.elapsedMs,
        height: cssHeight,
        staticMode,
        width: cssWidth
      })

      ctx.restore()
    }

    const shouldAnimate = () => {
      const state = animationState.current
      if (state.prefersReducedMotion || state.isAnimationDisabled) return false
      if (document.hidden || isSkyPaused()) return false
      return true
    }

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      lastTimestamp = null
    }

    const tick = (timestamp: number) => {
      rafId = null

      if (!shouldAnimate()) {
        lastTimestamp = null
        return
      }

      const dtMs = lastTimestamp === null ? 0 : timestamp - lastTimestamp
      lastTimestamp = timestamp

      animationState.current = advance(animationState.current, dtMs)
      renderFrame()

      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (rafId !== null || !shouldAnimate()) return
      lastTimestamp = null
      rafId = requestAnimationFrame(tick)
    }

    const syncLoop = () => {
      if (shouldAnimate()) {
        startLoop()
      } else {
        stopLoop()
      }
    }

    syncReducedMotionRef.current = (reduced: boolean) => {
      if (animationState.current.prefersReducedMotion === reduced) return

      animationState.current = {
        ...animationState.current,
        prefersReducedMotion: reduced,
        ...(reduced
          ? {
              mouseX: 0,
              mouseY: 0,
              scrollY: 0,
              targetMouseX: 0,
              targetMouseY: 0,
              targetScrollY: 0
            }
          : {})
      }

      if (reduced) {
        stopLoop()
        renderFrame()
      } else {
        syncLoop()
      }
    }

    const handleVisibilityChange = () => {
      syncLoop()
    }

    const onMouseMove = (event: MouseEvent) => {
      if (animationState.current.prefersReducedMotion || animationState.current.isAnimationDisabled) return

      const now = performance.now()
      if (now - lastMouseTime < 16) return
      lastMouseTime = now

      const width = window.innerWidth || 1
      const height = window.innerHeight || 1

      animationState.current.targetMouseX = (event.clientX / width - 0.5) * 2
      animationState.current.targetMouseY = (event.clientY / height - 0.5) * 2
    }

    const onScroll = () => {
      if (animationState.current.prefersReducedMotion || animationState.current.isAnimationDisabled) return

      const maxScroll = stableMaxScroll.current
      const normalized = maxScroll > 0 ? window.scrollY / maxScroll : 0

      animationState.current.targetScrollY = Math.min(1, Math.max(0, normalized))
    }

    const onResize = () => {
      const { dpr, height, width } = measureViewport()
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      const newIsPortrait = viewportHeight >= viewportWidth
      const wasAnimationDisabled = animationState.current.isAnimationDisabled
      const nextIsAnimationDisabled = viewportWidth < CONFIG.mobileBreakpoint

      const heightDelta = Math.abs(height - lastViewport.current.height)
      const orientationChanged = newIsPortrait !== lastViewport.current.isPortrait
      const widthChanged = width !== lastViewport.current.width
      const dprChanged = dpr !== lastViewport.current.dpr
      const breakpointChanged = nextIsAnimationDisabled !== wasAnimationDisabled
      const layoutChanged =
        orientationChanged || widthChanged || breakpointChanged || heightDelta > CONFIG.performance.heightNoiseThreshold

      animationState.current.isAnimationDisabled = nextIsAnimationDisabled

      if (layoutChanged || dprChanged) {
        sizeCanvas(width, height, dpr)

        if (layoutChanged) {
          initScene(width, height, nextIsAnimationDisabled)
        }

        lastViewport.current = { dpr, height, isPortrait: newIsPortrait, width }
        stableMaxScroll.current = Math.max(1, document.documentElement.scrollHeight - viewportHeight)

        renderFrame()
      } else {
        // Track latest height to prevent accumulation while still ignoring navbar noise.
        lastViewport.current.height = height
      }

      syncLoop()
    }

    const onResizeDebounced = () => {
      if (resizeTimer !== null) {
        clearTimeout(resizeTimer)
      }
      resizeTimer = setTimeout(() => {
        resizeTimer = null
        onResize()
      }, CONFIG.performance.debounceResize)
    }

    const observer = new MutationObserver(() => {
      syncLoop()
    })

    // Initial setup
    const initialReducedMotion =
      typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false

    const initialIsMobile = window.innerWidth < CONFIG.mobileBreakpoint
    animationState.current.prefersReducedMotion = initialReducedMotion
    animationState.current.isAnimationDisabled = initialIsMobile

    const { dpr, height, width } = measureViewport()
    sizeCanvas(width, height, dpr)
    initScene(width, height, initialIsMobile)

    lastViewport.current = {
      dpr,
      height,
      isPortrait: window.innerHeight >= window.innerWidth,
      width
    }

    stableMaxScroll.current = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

    renderFrame()
    setIsReady(true)
    onReadyRef.current?.()

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResizeDebounced)
    observer.observe(document.documentElement, {
      attributeFilter: [SKY_PAUSED_ATTRIBUTE],
      attributes: true
    })

    syncLoop()

    return () => {
      syncReducedMotionRef.current = null
      stopLoop()

      if (resizeTimer !== null) {
        clearTimeout(resizeTimer)
        resizeTimer = null
      }

      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResizeDebounced)
    }
  }, [])

  useEffect(() => {
    syncReducedMotionRef.current?.(prefersReducedMotion)
  }, [prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 -z-10 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
        isReady ? 'opacity-70 sm:opacity-[.6875] md:opacity-[.675] lg:opacity-[.6625] xl:opacity-65' : 'opacity-0'
      }`}
      style={{ height: '100lvh', width: '100lvw' }}
    />
  )
}

export default SpaceBackground
