import { site } from '@/content/site'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [{ changeFrequency: 'monthly', lastModified: now, priority: 1, url: `${site.url}/` }]
}
