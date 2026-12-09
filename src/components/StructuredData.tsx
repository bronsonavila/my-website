import { site } from '@/content/site'
import { siteMetadata } from '@/lib/metadata'

const personId = `${site.url}/#person`

const jsonData = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  description: site.description,
  inLanguage: 'en-US',
  name: site.title,
  url: `${site.url}/`,
  mainEntity: {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    description: site.description,
    image: `${site.url}${siteMetadata.siteImage}`,
    jobTitle: 'Software Engineer',
    url: `${site.url}/`,
    address: { '@type': 'PostalAddress', addressLocality: 'Honolulu', addressRegion: 'HI', addressCountry: 'US' },
    sameAs: [site.links.github, site.links.linkedin],
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'University of Hawaii at Manoa, William S. Richardson School of Law'
      },
      { '@type': 'CollegeOrUniversity', name: 'Hawaii Pacific University' },
      { '@type': 'EducationalOrganization', name: 'DevLeague' }
    ]
  }
}

// Escape "<" so no string value can close the script element.
const json = JSON.stringify(jsonData).replace(/</g, '\\u003c')

const StructuredData = () => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />

export default StructuredData
