// Shared content contract. U1 owns this file; later changes go through the coordinator.

export type YearMonth = `${number}-${number}` // '2026-11'

export type Site = {
  name: string
  url: 'https://bronsonavila.dev'
  title: string
  description: string
  lede: string
  about: string[] // About paragraphs, first person, in display order (addition to the contract)
  location: string // 'Honolulu, HI · HST'
  availability: string // 'For engineering opportunities, get in touch.'
  resumeHref: '/resume.pdf'
  email: string
  links: { github: string; linkedin: string; consultancy: string }
}

export type Outcome = {
  text: string
  metric?: string // '$600K', '25s → 5s'; set in mono; must appear on the resume
}

export type Role = {
  id: string
  org: string // consecutive roles with the same org are grouped in the ledger
  orgNote?: string // 'acquired by DoorDash'
  orgUrl?: string
  title: string
  summary: string // one sentence, the original site's brevity
  start: YearMonth
  end: YearMonth | null // null = Present
  location: string
  outcomes: Outcome[] // 2–3
  tech: string[] // at most 5
  caseStudy?: string // slug under /work
}

export type Project = {
  slug: string // also the key into projectImages
  name: string
  hook: string
  tier: 'flagship' | 'featured' | 'minor'
  tech: string[]
  links: { live?: string; source?: string; caseStudy?: string }
}

export type ImageVariant = { src: string; width: number; height: number }

export type GalleryPhoto = {
  id: string // Contentful sys.id, kept for parity checks
  caption: string // '' when none; never invented
  alt: string
  variants: ImageVariant[] // ascending: 960w, 1920w (smaller if the original is smaller)
  blurDataURL: string
}

export type GallerySlug = 'kyiv' | 'chernobyl' | 'appalachian-trail'
export type GalleryMeta = { slug: GallerySlug; title: string; year: string; intro: string }
export type Gallery = GalleryMeta & { cover: GalleryPhoto; photos: GalleryPhoto[] } // display order

export type CaseStudyMeta = {
  slug: string
  title: string
  summary: string
  role: string
  period: string
  stack: string[]
  published: YearMonth
}
