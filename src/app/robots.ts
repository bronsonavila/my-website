import type { MetadataRoute } from 'next'

// Static export: this file is written once at build time.
export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawling stays allowed so search engines can read the noindex tag and LinkedIn can build link cards.
    rules: { userAgent: '*', allow: '/' }
  }
}
