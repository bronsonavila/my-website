import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Gallery, GallerySlug } from '@/content/types'

export type ActiveGalleryState = {
  slug: GallerySlug
  index: number
}

type HistoryGallery = { gallery: string; photo: number }

// The open gallery lives in browser history, not in the address.
// Back closes the gallery and the address never changes.
function readHistory(galleryBySlug: Map<string, Gallery>): ActiveGalleryState | null {
  const state = window.history.state as Partial<HistoryGallery> | null

  if (!state || typeof state.gallery !== 'string' || typeof state.photo !== 'number') return null

  const gallery = galleryBySlug.get(state.gallery)

  if (!gallery || !Number.isInteger(state.photo) || state.photo < 0 || state.photo >= gallery.photos.length) {
    return null
  }

  return { slug: gallery.slug, index: state.photo }
}

function writeState(slug: GallerySlug, index: number): HistoryGallery {
  return { ...(window.history.state ?? {}), gallery: slug, photo: index }
}

function clearState() {
  const rest = { ...((window.history.state ?? {}) as Record<string, unknown>) }

  delete rest.gallery
  delete rest.photo

  return rest
}

function cleanAddress(): string {
  const url = new URL(window.location.href)

  url.searchParams.delete('gallery')
  url.searchParams.delete('photo')

  return `${url.pathname}${url.search}`
}

export function useGalleryUrlSync(galleries: Gallery[]) {
  const [active, setActive] = useState<ActiveGalleryState | null>(null)
  const activeRef = useRef<ActiveGalleryState | null>(null)
  const pushedHistoryRef = useRef(false)

  const galleryBySlug = useMemo(
    () => new Map<string, Gallery>(galleries.map((gallery) => [gallery.slug, gallery])),
    [galleries]
  )

  useEffect(() => {
    // Old addresses with ?gallery= lose the query. A reload never reopens a gallery.
    const address = cleanAddress()

    if (address !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(clearState(), '', address)
    } else if (readHistory(galleryBySlug)) {
      window.history.replaceState(clearState(), '')
    }

    const handlePopState = () => {
      const next = readHistory(galleryBySlug)

      pushedHistoryRef.current = false
      activeRef.current = next
      setActive(next)
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [galleryBySlug])

  const openGallery = useCallback(
    (slug: GallerySlug) => {
      const gallery = galleryBySlug.get(slug)

      if (!gallery || gallery.photos.length === 0) return

      const nextState: ActiveGalleryState = { slug, index: 0 }

      activeRef.current = nextState
      pushedHistoryRef.current = true
      setActive(nextState)
      window.history.pushState(writeState(slug, 0), '')
    },
    [galleryBySlug]
  )

  const closeGallery = useCallback(() => {
    if (!activeRef.current) return

    const shouldGoBack = pushedHistoryRef.current

    activeRef.current = null
    pushedHistoryRef.current = false
    setActive(null)

    if (shouldGoBack) {
      window.history.back()
    } else {
      window.history.replaceState(clearState(), '')
    }
  }, [])

  const setPhotoIndex = useCallback(
    (slug: GallerySlug, nextIndex: number) => {
      const gallery = galleryBySlug.get(slug)

      if (!gallery || nextIndex < 0 || nextIndex >= gallery.photos.length) return

      const nextState: ActiveGalleryState = { slug, index: nextIndex }

      activeRef.current = nextState
      setActive(nextState)
      window.history.replaceState(writeState(slug, nextIndex), '')
    },
    [galleryBySlug]
  )

  return {
    active,
    openGallery,
    closeGallery,
    setPhotoIndex
  }
}
