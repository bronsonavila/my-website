// Shared content contract. U1 owns this file; later changes go through the coordinator.

export type YearMonth = `${number}-${number}` // '2026-11'

export type Site = {
  name: string
  url: 'https://www.bronsonavila.dev'
  title: string
  description: string
  lede: string
  about: string[] // About paragraphs, first person, in display order (addition to the contract)
  availability: string // 'Need a website, an app, or an AI tool? Get in touch.'
  resumeHref: '/resume'
  links: { github: string; linkedin: string; consultancy: string }
}

export type Role = {
  id: string
  org: string // consecutive roles with the same org are grouped in the ledger
  orgNote?: string // 'acquired by DoorDash'
  title: string
  summary: string // one short line, shown under the role in the Experience ledger
  start: YearMonth
  end: YearMonth | null // null = Present
}

export type ProjectImage = { src: string; width: number; height: number; alt: string }

export type Project = {
  slug: string
  name: string
  hook: string
  links: { live?: string; source?: string }
  image?: ProjectImage // a screenshot in public/projects; a project without one draws its own plate
}

export type ImageVariant = { src: string; width: number; height: number }

export type GalleryPhoto = {
  id: string // stable key
  caption: string // '' when none; never invented
  alt?: string // only on uncaptioned photos, where the dialog falls back to it
  variants: ImageVariant[] // ascending: 960w, 1920w (smaller if the original is smaller)
  blurDataURL: string
}

export type GallerySlug = 'kyiv' | 'chernobyl' | 'appalachian-trail'
export type GalleryMeta = { slug: GallerySlug; title: string; year: string }
export type GalleryCover = Pick<GalleryPhoto, 'variants' | 'blurDataURL'>
export type Gallery = GalleryMeta & { cover: GalleryCover; photos: GalleryPhoto[] } // display order
