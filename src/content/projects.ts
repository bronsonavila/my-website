import type { Project } from './types'

// Display order.
export const projects: Project[] = [
  {
    slug: 'myhui-ai',
    name: 'MyHui AI',
    hook: 'Gives answers from the documents of an organization. Each answer shows the exact page.',
    tech: ['RAG', 'Python', 'FastAPI', 'AWS CDK', 'LLM Evaluation'],
    links: { live: 'https://www.myhui.ai/' },
    image: {
      src: '/projects/myhui-ai-75133c73.webp',
      width: 1500,
      height: 1000,
      alt: 'MyHui AI demo: an answer about pet rules with its citations, beside the cited House Rules page with the quoted rule highlighted.'
    }
  },
  {
    slug: 'hi-lane-ai',
    name: 'HI Lane AI',
    hook: 'Shows how lane closures in Hawaii affect your drive.',
    tech: ['Next.js', 'TypeScript', 'Google Gemini API', 'Mapbox', 'Supabase'],
    links: { live: 'https://www.hilane.ai/' },
    image: {
      src: '/projects/hi-lane-ai-e9c93f9c.webp',
      width: 1500,
      height: 1000,
      alt: "HI Lane AI: the closure list beside a map of Oahu with the day's lane closures traced along its roads."
    }
  },
  {
    slug: 'hawaii-attorney-database',
    name: 'Hawaii Attorney Database',
    hook: 'Search and chart data about more than 12,000 attorneys in Hawaii.',
    tech: ['React', 'TypeScript', 'Node.js', 'Material UI', 'Google Gemini API'],
    links: { live: 'https://www.hawaiiattorneydatabase.com/' },
    image: {
      src: '/projects/hawaii-attorney-database-2937fec0.webp',
      width: 1500,
      height: 1000,
      alt: 'Hawaii Attorney Database: a bar chart of Hawaii bar admissions by year, 1917 to the present.'
    }
  }
]
