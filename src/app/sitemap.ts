import { site } from '@/content/site'
import type { MetadataRoute } from 'next'

// Static export: this file is written once at build time.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [{ changeFrequency: 'monthly', lastModified: now, priority: 1, url: `${site.url}/` }]
}
