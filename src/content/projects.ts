import type { Project } from './types'

// Display order. Slugs match the image titles used by the Contentful export.
export const projects: Project[] = [
  {
    slug: 'myhui-ai',
    name: 'MyHui AI',
    hook: "A RAG service that answers questions from an organization's documents. Each answer cites the exact page and opens the document with the quote highlighted.",
    tier: 'flagship',
    tech: ['RAG', 'Python', 'FastAPI', 'AWS CDK', 'LLM Evaluation'],
    links: { live: 'https://www.myhui.ai/', caseStudy: '/work/myhui-ai' }
  },
  {
    slug: 'hi-lane-ai',
    name: 'HI Lane AI',
    hook: 'Shows active Hawaii lane closures on a map and uses Gemini to score how each one affects a driving plan.',
    tier: 'featured',
    tech: ['Next.js', 'TypeScript', 'Google Gemini API', 'Mapbox', 'Supabase'],
    links: { live: 'https://www.hilane.ai/' }
  },
  {
    slug: 'hawaii-attorney-database',
    name: 'Hawaii Attorney Database',
    hook: 'Search, filter, chart, and export data on 12,000+ attorneys licensed in Hawaii.',
    tier: 'featured',
    tech: ['React', 'TypeScript', 'Node.js', 'Material UI', 'Google Gemini API'],
    links: { live: 'https://www.hawaiiattorneydatabase.com/' }
  },
  {
    slug: 'tldr-newsletter-filter',
    name: 'TLDR Newsletter Filter',
    hook: 'Finds TLDR newsletter articles that match custom criteria using OpenRouter.',
    tier: 'minor',
    tech: ['Node.js', 'TypeScript', 'OpenRouter', 'Cheerio'],
    links: { source: 'https://github.com/bronsonavila/tldr-newsletter-filter' }
  },
  {
    slug: 'gptodo',
    name: 'GPToDo',
    hook: 'Converts photos of handwritten or typed to-do lists into interactive checklists.',
    tier: 'minor',
    tech: ['React', 'TypeScript', 'Google Gemini API', 'Supabase', 'Material UI'],
    links: { live: 'https://gptodo.app/' }
  }
]
