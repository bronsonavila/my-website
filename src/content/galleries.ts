import { galleryPhotos } from './galleries.generated'
import { galleriesMeta } from './galleries.meta'
import type { Gallery } from './types'

export const galleries: Gallery[] = galleriesMeta.map((meta) => ({
  ...meta,
  ...galleryPhotos[meta.slug]
}))
