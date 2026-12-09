import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Gallery, GallerySlug } from '@/content/types'

export type ActiveGalleryState = {
  slug: GallerySlug
  index: number
}

type ParsedUrlState =
  | { status: 'none' }
  | { status: 'invalid' }
  | { status: 'valid'; slug: GallerySlug; index: number; needsNormalize: boolean }

const POSITIVE_INTEGER_RE = /^[1-9]\d*$/

function parseGalleryUrl(search: string, galleryBySlug: Map<string, Gallery>): ParsedUrlState {
  const params = new URLSearchParams(search)
  const slugParam = params.get('gallery')
  const photoParam = params.get('photo')

  if (slugParam === null && photoParam === null) {
    return { status: 'none' }
  }

  if (slugParam === null) {
    return { status: 'invalid' }
  }

  const gallery = galleryBySlug.get(slugParam)

  if (!gallery || gallery.photos.length === 0) {
    return { status: 'invalid' }
  }

  if (photoParam === null) {
    return { status: 'valid', slug: gallery.slug, index: 0, needsNormalize: true }
  }

  if (!POSITIVE_INTEGER_RE.test(photoParam)) {
    return { status: 'invalid' }
  }

  const photoNumber = Number(photoParam)

  if (!Number.isSafeInteger(photoNumber) || photoNumber < 1 || photoNumber > gallery.photos.length) {
    return { status: 'invalid' }
  }

  return { status: 'valid', slug: gallery.slug, index: photoNumber - 1, needsNormalize: false }
}

function buildGalleryUrl(slug: GallerySlug, photoNumber: number): string {
  const url = new URL(window.location.href)

  url.searchParams.set('gallery', slug)
  url.searchParams.set('photo', String(photoNumber))

  return `${url.pathname}${url.search}${url.hash}`
}

function buildCleanUrl(): string {
  const url = new URL(window.location.href)

  url.searchParams.delete('gallery')
  url.searchParams.delete('photo')

  return `${url.pathname}${url.search}${url.hash}`
}

export function useGalleryUrlSync(galleries: Gallery[]) {
  const [active, setActive] = useState<ActiveGalleryState | null>(null)
  const activeRef = useRef<ActiveGalleryState | null>(null)
  const pushedHistoryRef = useRef(false)

  const galleryBySlug = useMemo(
    () => new Map<string, Gallery>(galleries.map((gallery) => [gallery.slug, gallery])),
    [galleries]
  )

  const syncFromLocation = useCallback(() => {
    const parsed = parseGalleryUrl(window.location.search, galleryBySlug)

    if (parsed.status === 'valid') {
      const nextState: ActiveGalleryState = { slug: parsed.slug, index: parsed.index }

      activeRef.current = nextState
      setActive(nextState)

      if (parsed.needsNormalize) {
        window.history.replaceState(null, '', buildGalleryUrl(parsed.slug, parsed.index + 1))
      }

      return
    }

    activeRef.current = null
    setActive(null)

    if (parsed.status === 'invalid') {
      window.history.replaceState(null, '', buildCleanUrl())
    }
  }, [galleryBySlug])

  useEffect(() => {
    syncFromLocation()

    const handlePopState = () => {
      pushedHistoryRef.current = false
      syncFromLocation()
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [syncFromLocation])

  const openGallery = useCallback(
    (slug: GallerySlug) => {
      const gallery = galleryBySlug.get(slug)

      if (!gallery || gallery.photos.length === 0) return

      const nextState: ActiveGalleryState = { slug, index: 0 }

      activeRef.current = nextState
      pushedHistoryRef.current = true
      setActive(nextState)
      window.history.pushState(null, '', buildGalleryUrl(slug, 1))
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
      window.history.replaceState(null, '', buildCleanUrl())
    }
  }, [])

  const setPhotoIndex = useCallback(
    (slug: GallerySlug, nextIndex: number) => {
      const gallery = galleryBySlug.get(slug)

      if (!gallery || nextIndex < 0 || nextIndex >= gallery.photos.length) return

      const nextState: ActiveGalleryState = { slug, index: nextIndex }

      activeRef.current = nextState
      setActive(nextState)
      window.history.replaceState(null, '', buildGalleryUrl(slug, nextIndex + 1))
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
