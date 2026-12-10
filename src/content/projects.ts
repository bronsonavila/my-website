import type { Project } from './types'

// Display order.
export const projects: Project[] = [
  {
    slug: 'myhui-ai',
    name: 'MyHui AI',
    hook: "Answers from an organization's own documents, with the page cited.",
    tech: ['RAG', 'Python', 'FastAPI', 'AWS CDK', 'LLM Evaluation'],
    links: { live: 'https://www.myhui.ai/' },
    image: {
      src: '/projects/myhui-ai-406d64f5.webp',
      width: 1600,
      height: 960,
      alt: 'MyHui AI demo: an answer about pet rules with its citations, beside the cited House Rules page with the quoted rule highlighted.'
    }
  },
  {
    slug: 'hi-lane-ai',
    name: 'HI Lane AI',
    hook: 'Hawaii lane closures, checked against your drive.',
    tech: ['Next.js', 'TypeScript', 'Google Gemini API', 'Mapbox', 'Supabase'],
    links: { live: 'https://www.hilane.ai/' },
    image: {
      src: '/projects/hi-lane-ai-3332589c.webp',
      width: 1440,
      height: 960,
      alt: 'HI Lane AI: a route form beside a map of Oahu with a lane closure marked along the drive.'
    }
  },
  {
    slug: 'hawaii-attorney-database',
    name: 'Hawaii Attorney Database',
    hook: 'Data on 12,000+ attorneys licensed in Hawaii.',
    tech: ['React', 'TypeScript', 'Node.js', 'Material UI', 'Google Gemini API'],
    links: { live: 'https://www.hawaiiattorneydatabase.com/' },
    image: {
      src: '/projects/hawaii-attorney-database-6eeebc30.webp',
      width: 1440,
      height: 960,
      alt: 'Hawaii Attorney Database: a stacked bar chart of bar admissions by year over a data grid.'
    }
  }
]
