'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle, DialogClose } from '@/components/ui/dialog'
import { ReactNode, useEffect, useState } from 'react'
import type { Gallery } from '@/content/types'
import { galleryImageSizes, getGalleryImageSources, useGalleryNavigation } from '@/hooks/useGalleryNavigation'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { setSkyPaused } from '@/lib/sky'

export function GalleryDialog({ gallery, children }: { gallery: Gallery; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const { photos, title, year } = gallery
  const { index, current, goToPreviousImage, goToNextImage, resetNavigation } = useGalleryNavigation(photos, open)

  useKeyboardNavigation(open, goToPreviousImage, goToNextImage)

  useEffect(() => {
    if (!open) return

    setSkyPaused(true)

    return () => setSkyPaused(false)
  }, [open])

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) resetNavigation()

    setOpen(isOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children}

      <DialogContent className="bg-background border-none p-0 shadow-xl" aria-describedby={undefined}>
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
              className="bg-background/70 hover:bg-background col-[1] row-[2] justify-self-start rounded p-2 backdrop-blur disabled:opacity-40"
              disabled={photos.length <= 1}
              onClick={goToPreviousImage}
              type="button"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative col-[2] row-[2] mx-auto aspect-[3/2] h-full w-full overflow-hidden rounded-md outline-none">
              {current && (
                // Exported WebP variants already supply responsive image optimization.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={current.id}
                  {...getGalleryImageSources(current)}
                  alt={current.caption || current.alt || title}
                  className="absolute inset-0 h-full w-full object-contain"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  sizes={galleryImageSizes}
                  style={{
                    backgroundImage: `url(${current.blurDataURL})`,
                    backgroundPosition: 'center',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat'
                  }}
                />
              )}
            </div>

            <button
              aria-label="Next"
              className="bg-background/70 hover:bg-background col-[3] row-[2] justify-self-end rounded p-2 backdrop-blur disabled:opacity-40"
              disabled={photos.length <= 1}
              onClick={goToNextImage}
              type="button"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <DialogClose className="ring-offset-background focus-visible:ring-ring col-[3] row-[1] justify-self-end rounded p-2 opacity-80 transition-opacity hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
              <X className="h-5 w-5" />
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
