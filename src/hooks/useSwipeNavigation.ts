import { type PointerEvent, useCallback, useRef, useState } from 'react'

const SWIPE_THRESHOLD_PX = 50
const DIRECTION_LOCK_SLOP_PX = 8

type UseSwipeNavigationOptions = {
  disabled?: boolean
  onNext: () => void
  onPrevious: () => void
}

type DragState = {
  pointerId: number
  startX: number
  startY: number
  axis: 'x' | 'y' | null
}

export function useSwipeNavigation({ disabled = false, onNext, onPrevious }: UseSwipeNavigationOptions) {
  const dragRef = useRef<DragState | null>(null)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const resetDrag = useCallback(() => {
    dragRef.current = null
    setIsDragging(false)
    setDragOffset(0)
  }, [])

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (disabled || event.button !== 0) return

      if (dragRef.current !== null && dragRef.current.pointerId !== event.pointerId) {
        resetDrag()

        return
      }

      dragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        axis: null
      }
      setDragOffset(0)

      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Synthetic pointer events in tests may not have an active browser pointer ID.
      }
    },
    [disabled, resetDrag]
  )

  const onPointerMove = useCallback((event: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current

    if (!drag || event.pointerId !== drag.pointerId) return

    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY

    if (drag.axis === null) {
      if (Math.abs(dx) < DIRECTION_LOCK_SLOP_PX && Math.abs(dy) < DIRECTION_LOCK_SLOP_PX) {
        return
      }

      if (Math.abs(dy) >= Math.abs(dx)) {
        drag.axis = 'y'
        setIsDragging(false)
        setDragOffset(0)

        try {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
          }
        } catch {
          // Ignore release errors for synthetic pointer events.
        }

        return
      }

      drag.axis = 'x'
      setIsDragging(true)
    }

    if (drag.axis === 'x') {
      setDragOffset(dx)
    }
  }, [])

  const finishGesture = useCallback(
    (event: PointerEvent<HTMLElement>, cancelled: boolean) => {
      const drag = dragRef.current

      if (!drag || event.pointerId !== drag.pointerId) return

      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      } catch {
        // Ignore release errors for synthetic pointer events.
      }

      const dx = event.clientX - drag.startX
      const dy = event.clientY - drag.startY
      const axis = drag.axis

      resetDrag()

      if (cancelled || axis === 'y') return
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return

      if (dx < 0) {
        onNext()
      } else {
        onPrevious()
      }
    },
    [onNext, onPrevious, resetDrag]
  )

  const onPointerUp = useCallback((event: PointerEvent<HTMLElement>) => finishGesture(event, false), [finishGesture])

  const onPointerCancel = useCallback((event: PointerEvent<HTMLElement>) => finishGesture(event, true), [finishGesture])

  return {
    dragOffset,
    isDragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel
    }
  }
}
