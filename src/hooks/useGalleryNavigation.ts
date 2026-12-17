import { useCallback, useEffect, useRef, useState } from 'react'
import type { GalleryPhoto } from '@/content/types'

export const galleryImageSizes =
  '(min-width: 1536px) 968px, (min-width: 1280px) 840px, (min-width: 1024px) 712px, (min-width: 640px) calc(100vw - 152px), calc(100vw - 136px)'

export function getGalleryImageSources(photo: Pick<GalleryPhoto, 'variants'>) {
  const largest = photo.variants[photo.variants.length - 1]

  return {
    src: largest.src,
    srcSet: photo.variants.map((variant) => `${variant.src} ${variant.width}w`).join(', '),
    width: largest.width,
    height: largest.height
  }
}

const preloadedImages = new Set<string>()

// Starts fetching a photo at the size the gallery dialog shows it, once per photo per page load.
export function preloadGalleryImage(photo: Pick<GalleryPhoto, 'variants'>, fetchPriority: 'auto' | 'low' = 'low') {
  const source = getGalleryImageSources(photo)

  if (preloadedImages.has(source.src)) return

  preloadedImages.add(source.src)

  const image = new window.Image()

  image.decoding = 'async'
  image.fetchPriority = fetchPriority
  image.sizes = galleryImageSizes
  image.srcset = source.srcSet
  image.src = source.src
}

let legacyCachesCleaned = false

async function cleanLegacyCaches() {
  if (legacyCachesCleaned || !('caches' in window)) return

  legacyCachesCleaned = true

  try {
    await Promise.allSettled([window.caches.delete('gallery-images-v1'), window.caches.delete('gallery-api-v1')])
  } catch {
    // CacheStorage can be unavailable even when the browser exposes it.
  }
}

type UseGalleryNavigationOptions = {
  index?: number
  onIndexChange?: (nextIndex: number) => void
}

export function useGalleryNavigation(photos: GalleryPhoto[], open: boolean, options: UseGalleryNavigationOptions = {}) {
  const [uncontrolledIndex, setUncontrolledIndex] = useState(0)
  const isControlled = options.index !== undefined
  const index = isControlled ? options.index! : uncontrolledIndex
  const indexRef = useRef(index)
  const onIndexChangeRef = useRef(options.onIndexChange)

  indexRef.current = index
  onIndexChangeRef.current = options.onIndexChange

  useEffect(() => {
    void cleanLegacyCaches()
  }, [])

  const updateIndex = useCallback(
    (nextIndex: number) => {
      indexRef.current = nextIndex

      if (isControlled) {
        onIndexChangeRef.current?.(nextIndex)
      } else {
        setUncontrolledIndex(nextIndex)
      }
    },
    [isControlled]
  )

  const resetNavigation = useCallback(() => updateIndex(0), [updateIndex])

  const goToPreviousImage = useCallback(() => {
    if (photos.length <= 1) return

    updateIndex((indexRef.current - 1 + photos.length) % photos.length)
  }, [photos.length, updateIndex])

  const goToNextImage = useCallback(() => {
    if (photos.length <= 1) return

    updateIndex((indexRef.current + 1) % photos.length)
  }, [photos.length, updateIndex])

  useEffect(() => {
    if (!open || photos.length <= 1) return

    const neighbours = new Set([(index + 1) % photos.length, (index - 1 + photos.length) % photos.length])

    for (const neighbour of neighbours) preloadGalleryImage(photos[neighbour])
  }, [photos, index, open])

  return { index, current: photos[index], goToPreviousImage, goToNextImage, resetNavigation }
}
