import { site } from '@/content/site'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    { changeFrequency: 'monthly', lastModified: now, priority: 1, url: `${site.url}/` },
    { changeFrequency: 'yearly', lastModified: now, priority: 0.3, url: `${site.url}/accessibility` }
  ]
}
