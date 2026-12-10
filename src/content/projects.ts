import type { Project } from './types'
import { projectImages } from './galleries.generated'

// Display order.
export const projects: Project[] = [
  {
    slug: 'myhui-ai',
    name: 'MyHui AI',
    hook: 'Helps Hawaii organizations such as condo associations, management companies, schools and nonprofits find answers in their own documents. Each answer opens the exact page with the quoted passage highlighted.',
    tech: ['RAG', 'Python', 'FastAPI', 'AWS CDK', 'LLM Evaluation'],
    links: { live: 'https://www.myhui.ai/' },
    image: {
      ...projectImages['myhui-ai'],
      alt: 'MyHui AI demo: an answer about pet rules with its citations, beside the cited House Rules page with the quoted rule highlighted.'
    }
  },
  {
    slug: 'hi-lane-ai',
    name: 'HI Lane AI',
    hook: 'See how lane closures across Hawaii affect your drive. Choose an island and set your start and end points to see each closure on your route over the next 24 hours.',
    tech: ['Next.js', 'TypeScript', 'Google Gemini API', 'Mapbox', 'Supabase'],
    links: { live: 'https://www.hilane.ai/' },
    image: {
      ...projectImages['hi-lane-ai'],
      alt: "HI Lane AI: the closure list beside a map of Oahu with the day's lane closures traced along its roads."
    }
  },
  {
    slug: 'hawaii-attorney-database',
    name: 'Hawaii Attorney Database',
    hook: 'Search and chart data on 12,000+ attorneys licensed in Hawaii. Look up any attorney or explore a century of bar admissions and the law schools behind them.',
    tech: ['React', 'TypeScript', 'Node.js', 'Material UI', 'Google Gemini API'],
    links: { live: 'https://www.hawaiiattorneydatabase.com/' },
    image: {
      ...projectImages['hawaii-attorney-database'],
      alt: 'Hawaii Attorney Database: a bar chart of Hawaii bar admissions by year, 1917 to the present.'
    }
  }
]
