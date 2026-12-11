'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import type { Gallery, GalleryPhoto } from '@/content/types'
import { galleryImageSizes, getGalleryImageSources, useGalleryNavigation } from '@/hooks/useGalleryNavigation'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { useSwipeNavigation } from '@/hooks/useSwipeNavigation'
import { setSkyPaused } from '@/lib/sky'
import { cn } from '@/lib/utils'

type PhotoFrameStatus = 'loading' | 'loaded' | 'failed'

function GalleryPhotoFrame({ photo, title }: { photo: GalleryPhoto; title: string }) {
  const [status, setStatus] = useState<PhotoFrameStatus>('loading')
  const imageRef = useRef<HTMLImageElement | null>(null)
  const frameIdRef = useRef<number | null>(null)

  const cancelReveal = useCallback(() => {
    if (frameIdRef.current !== null) {
      window.cancelAnimationFrame(frameIdRef.current)
      frameIdRef.current = null
    }
  }, [])

  const reveal = useCallback(() => {
    if (frameIdRef.current !== null) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStatus('loaded')

      return
    }

    frameIdRef.current = window.requestAnimationFrame(() => {
      frameIdRef.current = null
      setStatus('loaded')
    })
  }, [])

  const fail = useCallback(() => {
    cancelReveal()
    setStatus('failed')
  }, [cancelReveal])

  useEffect(() => {
    const img = imageRef.current

    if (img?.complete) {
      if (img.naturalWidth > 0) {
        reveal()
      } else {
        fail()
      }
    }

    return cancelReveal
  }, [cancelReveal, fail, reveal])

  const { width, height } = photo.variants[photo.variants.length - 1]

  // The placeholder and the photo share one box cut to the photo's own shape, as large as fits the
  // frame. Without it the placeholder (a 16x11 thumbnail) was laid out against the whole frame, and
  // where the frame is much taller than the photo (a phone held sideways) its scaled-up edges showed
  // as a blurred band above and below the photo while it faded in.
  return (
    <>
      <div className="[container-type:size] absolute inset-0 grid place-items-center">
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: `${width} / ${height}`, width: `min(100cqw, 100cqh * ${width / height})` }}
        >
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-150 ease-out motion-reduce:transition-none motion-reduce:delay-0',
              status === 'loaded'
                ? 'opacity-0 delay-200'
                : status === 'failed'
                  ? 'opacity-0 delay-0'
                  : 'opacity-100 delay-0'
            )}
            style={{ backgroundImage: `url(${photo.blurDataURL})` }}
          />

          {/* Exported WebP variants already supply responsive image optimization. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imageRef}
            {...getGalleryImageSources(photo)}
            alt={photo.caption || photo.alt || title}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ease-out motion-reduce:transition-none',
              status === 'loaded' ? 'opacity-100' : 'opacity-0'
            )}
            decoding="async"
            draggable={false}
            fetchPriority="high"
            loading="eager"
            onError={fail}
            onLoad={reveal}
            sizes={galleryImageSizes}
          />
        </div>
      </div>

      {status === 'failed' && (
        <p className="text-muted-foreground absolute inset-0 grid place-items-center px-4 text-center text-[0.8125rem] sm:text-[0.875rem]">
          {"This photo didn't load."}
        </p>
      )}
    </>
  )
}

export type GalleryDialogProps = {
  gallery: Gallery
  children: ReactNode
  open?: boolean
  photoIndex?: number
  onOpenChange?: (open: boolean) => void
  onPhotoIndexChange?: (index: number) => void
}

export function GalleryDialog({
  gallery,
  children,
  open: controlledOpen,
  photoIndex,
  onOpenChange,
  onPhotoIndexChange
}: GalleryDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const isOpenControlled = controlledOpen !== undefined
  const open = isOpenControlled ? controlledOpen : uncontrolledOpen

  const nextButtonRef = useRef<HTMLButtonElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const slideDirRef = useRef<-1 | 0 | 1>(0)

  const { photos, title, year } = gallery
  const { index, current, goToPreviousImage, goToNextImage, resetNavigation } = useGalleryNavigation(photos, open, {
    index: photoIndex,
    onIndexChange: onPhotoIndexChange
  })

  const handlePrevious = useCallback(() => {
    slideDirRef.current = -1
    goToPreviousImage()
  }, [goToPreviousImage])

  const handleNext = useCallback(() => {
    slideDirRef.current = 1
    goToNextImage()
  }, [goToNextImage])

  useKeyboardNavigation(open, handlePrevious, handleNext)

  const {
    dragOffset,
    isDragging,
    handlers: swipeHandlers
  } = useSwipeNavigation({
    disabled: photos.length <= 1,
    onNext: handleNext,
    onPrevious: handlePrevious
  })

  useEffect(() => {
    if (!open) {
      slideDirRef.current = 0
      return
    }

    setSkyPaused(true)

    return () => setSkyPaused(false)
  }, [open])

  // The lightbox opens out of the print that was pressed and closes back into it. As the dialog
  // mounts, this hands its CSS animation the print's offset from the centre of the viewport and
  // its size relative to the dialog. With no print in view (a shared link), the dialog keeps its
  // plain entrance.
  const placeOrigin = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node) return

      const print = document.querySelector<HTMLElement>(`[data-gallery-print="${gallery.slug}"]`)
      const rect = print?.getBoundingClientRect()

      if (!rect || rect.width === 0 || rect.bottom < 0 || rect.top > window.innerHeight) return

      // offsetWidth is the laid-out size, untouched by the entrance transform already in play.
      const scale = Math.min(0.7, Math.max(0.06, rect.width / Math.max(1, node.offsetWidth)))

      node.style.setProperty('--gallery-x', `${(rect.left + rect.width / 2 - window.innerWidth / 2).toFixed(1)}px`)
      node.style.setProperty('--gallery-y', `${(rect.top + rect.height / 2 - window.innerHeight / 2).toFixed(1)}px`)
      node.style.setProperty('--gallery-s', scale.toFixed(4))
      node.dataset.fromPrint = ''
    },
    [gallery.slug]
  )

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) slideDirRef.current = 0

    if (isOpenControlled) {
      onOpenChange?.(isOpen)

      return
    }

    if (isOpen) resetNavigation()

    setUncontrolledOpen(isOpen)
  }

  const counterText = `${String(index + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`
  const rollProgress = photos.length > 0 ? (index + 1) / photos.length : 1
  const slideClass =
    slideDirRef.current === 1 ? 'gallery-slide-next' : slideDirRef.current === -1 ? 'gallery-slide-prev' : undefined

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children}

      <DialogContent
        aria-describedby={undefined}
        className="gallery-sheet bg-background/95 border-border/80 border p-0"
        ref={placeOrigin}
        onOpenAutoFocus={(event) => {
          event.preventDefault()

          if (nextButtonRef.current && !nextButtonRef.current.disabled) {
            nextButtonRef.current.focus()
          } else {
            closeButtonRef.current?.focus()
          }
        }}
      >
        <div className="gallery-stage relative mx-auto w-[100vw] lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
          <div className="gallery-grid grid max-h-[78dvh] grid-cols-[auto_1fr_auto] grid-rows-[auto_1fr_auto_auto] items-center gap-x-2 gap-y-2 p-3 sm:gap-x-4 sm:gap-y-3 sm:p-4 lg:max-h-[84dvh] lg:gap-x-6 lg:gap-y-3 lg:p-6 xl:max-h-[90dvh] 2xl:max-h-[94dvh]">
            <div className="gallery-head col-[1/3] row-[1] flex items-baseline justify-between gap-4 pl-1 sm:pl-2">
              <DialogTitle className="gallery-title text-faint font-mono text-[0.6875rem] font-normal tracking-[0.14em] uppercase">
                {/* Non-breaking around the dot: a narrow column wraps the title's words, never "· year" alone. */}
                {`${title}\u00a0·\u00a0${year}`}
              </DialogTitle>

              <div className="gallery-count font-mono text-[0.75rem] tabular-nums">
                <span aria-live="polite" aria-atomic="true" className="sr-only">
                  Photo {index + 1} of {photos.length}
                </span>
                <span aria-hidden="true" className="text-muted-foreground">
                  {counterText}
                </span>
              </div>
            </div>

            <button
              aria-label="Previous"
              className="gallery-prev hover:bg-accent hover:border-faint/40 relative col-[1] row-[4] inline-flex h-10 w-10 items-center justify-center justify-self-start rounded-sm border border-transparent transition-[background-color,border-color,transform] duration-200 before:absolute before:inset-[-3px] before:content-[''] hover:-translate-x-0.5 disabled:opacity-35 motion-reduce:transition-none sm:row-[2] sm:h-11 sm:w-11 sm:before:hidden"
              disabled={photos.length <= 1}
              onClick={handlePrevious}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>

            <div
              {...swipeHandlers}
              className="gallery-photo relative col-[1/4] row-[2] -mx-3 aspect-[3/2] h-full w-[calc(100%+1.5rem)] touch-pan-y overflow-hidden outline-none select-none sm:col-[2] sm:mx-auto sm:w-full sm:rounded-sm"
            >
              {current && (
                <div
                  key={current.id}
                  className={cn(
                    'relative h-full w-full',
                    slideClass,
                    isDragging
                      ? 'transition-none'
                      : 'transition-transform duration-200 ease-out motion-reduce:transition-none'
                  )}
                  style={dragOffset !== 0 ? { transform: `translateX(${dragOffset}px)` } : undefined}
                >
                  <GalleryPhotoFrame photo={current} title={title} />
                </div>
              )}
            </div>

            <button
              ref={nextButtonRef}
              aria-label="Next"
              className="gallery-next hover:bg-accent hover:border-faint/40 relative col-[3] row-[4] inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-sm border border-transparent transition-[background-color,border-color,transform] duration-200 before:absolute before:inset-[-3px] before:content-[''] hover:translate-x-0.5 disabled:opacity-35 motion-reduce:transition-none sm:row-[2] sm:h-11 sm:w-11 sm:before:hidden"
              disabled={photos.length <= 1}
              onClick={handleNext}
              type="button"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>

            <DialogClose
              ref={closeButtonRef}
              className="gallery-close hover:bg-accent hover:border-faint/40 relative col-[3] row-[1] inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-sm border border-transparent opacity-80 transition-[opacity,background-color,border-color] before:absolute before:inset-[-3px] before:content-[''] hover:opacity-100 motion-reduce:transition-none sm:h-11 sm:w-11 sm:before:hidden"
            >
              <X aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DialogClose>

            <div
              aria-hidden="true"
              className="gallery-progress bg-border col-[1/4] row-[3] h-px w-full overflow-hidden sm:col-[2]"
            >
              <div
                className="bg-foreground/65 h-full w-full origin-left transition-transform duration-500 ease-[var(--ease-quiet)] motion-reduce:transition-none"
                style={{ transform: `scaleX(${rollProgress})` }}
              />
            </div>

            <div className="gallery-caption col-[2] row-[4] flex h-[4.5em] items-center justify-center text-center text-[0.8125rem] sm:col-[1/4] sm:h-auto sm:items-start sm:px-4 sm:text-[0.875rem]">
              <p className="text-muted-foreground line-clamp-3 max-w-[52ch] leading-[1.5] sm:line-clamp-2 sm:min-h-[3em]">
                {current?.caption}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
