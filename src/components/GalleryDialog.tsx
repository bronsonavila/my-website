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

function GalleryPhotoFrame({ photo, title }: { photo: GalleryPhoto; title: string }) {
  const [loaded, setLoaded] = useState(false)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const frameIdRef = useRef<number | null>(null)

  const reveal = useCallback(() => {
    if (frameIdRef.current !== null) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLoaded(true)

      return
    }

    frameIdRef.current = window.requestAnimationFrame(() => {
      frameIdRef.current = null
      setLoaded(true)
    })
  }, [])

  useEffect(() => {
    const img = imageRef.current

    if (img && img.complete && img.naturalWidth > 0) {
      reveal()
    }

    return () => {
      if (frameIdRef.current !== null) {
        window.cancelAnimationFrame(frameIdRef.current)
        frameIdRef.current = null
      }
    }
  }, [reveal])

  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 bg-contain bg-center bg-no-repeat transition-opacity duration-150 ease-out motion-reduce:transition-none motion-reduce:delay-0',
          loaded ? 'opacity-0 delay-200' : 'opacity-100 delay-0'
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
          'absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ease-out motion-reduce:transition-none',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
        decoding="async"
        draggable={false}
        fetchPriority="high"
        loading="eager"
        onLoad={reveal}
        sizes={galleryImageSizes}
      />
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

  const { photos, title, year } = gallery
  const { index, current, goToPreviousImage, goToNextImage, resetNavigation } = useGalleryNavigation(photos, open, {
    index: photoIndex,
    onIndexChange: onPhotoIndexChange
  })

  useKeyboardNavigation(open, goToPreviousImage, goToNextImage)

  const {
    dragOffset,
    isDragging,
    handlers: swipeHandlers
  } = useSwipeNavigation({
    disabled: photos.length <= 1,
    onNext: goToNextImage,
    onPrevious: goToPreviousImage
  })

  useEffect(() => {
    if (!open) return

    setSkyPaused(true)

    return () => setSkyPaused(false)
  }, [open])

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpenControlled) {
      onOpenChange?.(isOpen)

      return
    }

    if (isOpen) resetNavigation()

    setUncontrolledOpen(isOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children}

      <DialogContent
        aria-describedby={undefined}
        className="bg-background border-none p-0 shadow-xl"
        onOpenAutoFocus={(event) => {
          event.preventDefault()

          if (nextButtonRef.current && !nextButtonRef.current.disabled) {
            nextButtonRef.current.focus()
          } else {
            closeButtonRef.current?.focus()
          }
        }}
      >
        <DialogTitle className="sr-only">{`${title} · ${year}`}</DialogTitle>

        <div className="relative mx-auto w-[100vw] lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
          <div className="grid max-h-[70dvh] grid-cols-[auto_1fr_auto] grid-rows-[auto_1fr_auto] items-center gap-x-3 gap-y-2 p-3 sm:gap-x-4 sm:gap-y-3 sm:p-4 lg:max-h-[80dvh] lg:gap-x-6 lg:gap-y-4 lg:p-6 xl:max-h-[90dvh] 2xl:max-h-[95dvh]">
            <div className="col-[2] row-[1] flex items-center justify-center gap-x-1 text-sm">
              <span aria-live="polite" aria-atomic="true" className="sr-only">
                Photo {index + 1} of {photos.length}
              </span>
              <span aria-hidden="true" className="text-muted-foreground flex-1 text-right">
                {index + 1}
              </span>
              <span aria-hidden="true" className="text-muted-foreground">
                of
              </span>
              <span aria-hidden="true" className="text-muted-foreground flex-1 text-left">
                {photos.length}
              </span>
            </div>

            <button
              aria-label="Previous"
              className="bg-background/80 hover:bg-accent col-[1] row-[2] inline-flex h-11 w-11 items-center justify-center justify-self-start rounded-md transition-colors disabled:opacity-40 motion-reduce:transition-none"
              disabled={photos.length <= 1}
              onClick={goToPreviousImage}
              type="button"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>

            <div
              {...swipeHandlers}
              className="relative col-[2] row-[2] mx-auto aspect-[3/2] h-full w-full touch-pan-y overflow-hidden rounded-md outline-none select-none"
            >
              {current && (
                <div
                  key={current.id}
                  className={cn(
                    'relative h-full w-full',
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
              className="bg-background/80 hover:bg-accent col-[3] row-[2] inline-flex h-11 w-11 items-center justify-center justify-self-end rounded-md transition-colors disabled:opacity-40 motion-reduce:transition-none"
              disabled={photos.length <= 1}
              onClick={goToNextImage}
              type="button"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>

            <DialogClose
              ref={closeButtonRef}
              className="hover:bg-accent col-[3] row-[1] inline-flex h-11 w-11 items-center justify-center justify-self-end rounded-md opacity-80 transition-[opacity,background-color] hover:opacity-100 motion-reduce:transition-none"
            >
              <X aria-hidden="true" className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </DialogClose>

            <div className="relative col-span-3 row-[3] flex h-0 min-h-[36px] justify-center">
              <div className="bg-background text-muted-foreground absolute w-[100vw] px-6 pt-2 pb-5 text-center lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
                <p className="line-clamp-3 text-sm">{current?.caption}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
