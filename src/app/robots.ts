import { siteMetadata } from '@/lib/metadata'
import type { MetadataRoute } from 'next'

// Static export: this file is written once at build time.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteMetadata.siteUrl}/sitemap.xml`
  }
}
