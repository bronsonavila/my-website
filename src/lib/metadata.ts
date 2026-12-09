import { site } from '@/content/site'

// Derived from src/content/site.ts. `title` stays the short name because the layout uses it for the
// title template and the Open Graph site name; `fullTitle` is the longer document title.
export const siteMetadata = {
  author: site.name,
  authorUsername: '@bronsonavila',
  description: site.description,
  fullTitle: site.title,
  siteImage: '/image-512x512.png',
  siteUrl: site.url,
  title: site.name
}
