import { caseStudies } from '@/content/case-studies'
import { site } from '@/content/site'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    { changeFrequency: 'monthly', lastModified: now, priority: 1, url: `${site.url}/` },
    ...caseStudies.map(({ slug }) => ({
      changeFrequency: 'monthly' as const,
      lastModified: now,
      priority: 0.8,
      url: `${site.url}/work/${slug}`
    })),
    { changeFrequency: 'yearly', lastModified: now, priority: 0.3, url: `${site.url}/accessibility` }
  ]
}
