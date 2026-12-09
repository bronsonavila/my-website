import type { Project } from './types'

// Display order. Slugs match the image titles used by the Contentful export.
export const projects: Project[] = [
  {
    slug: 'myhui-ai',
    name: 'MyHui AI',
    hook: "Answers from an organization's own documents, with the page cited.",
    tier: 'flagship',
    tech: ['RAG', 'Python', 'FastAPI', 'AWS CDK', 'LLM Evaluation'],
    links: { live: 'https://www.myhui.ai/', caseStudy: '/work/myhui-ai' }
  },
  {
    slug: 'hi-lane-ai',
    name: 'HI Lane AI',
    hook: 'Hawaii lane closures, checked against your drive.',
    tier: 'featured',
    tech: ['Next.js', 'TypeScript', 'Google Gemini API', 'Mapbox', 'Supabase'],
    links: { live: 'https://www.hilane.ai/' }
  },
  {
    slug: 'hawaii-attorney-database',
    name: 'Hawaii Attorney Database',
    hook: 'Data on 12,000+ attorneys licensed in Hawaii.',
    tier: 'featured',
    tech: ['React', 'TypeScript', 'Node.js', 'Material UI', 'Google Gemini API'],
    links: { live: 'https://www.hawaiiattorneydatabase.com/' }
  },
  {
    slug: 'tldr-newsletter-filter',
    name: 'TLDR Newsletter Filter',
    hook: 'Finds TLDR articles that match your criteria.',
    tier: 'minor',
    tech: ['Node.js', 'TypeScript', 'OpenRouter', 'Cheerio'],
    links: { source: 'https://github.com/bronsonavila/tldr-newsletter-filter' }
  },
  {
    slug: 'gptodo',
    name: 'GPToDo',
    hook: 'Turns a photo of a to-do list into a checklist.',
    tier: 'minor',
    tech: ['React', 'TypeScript', 'Google Gemini API', 'Supabase', 'Material UI'],
    links: { live: 'https://gptodo.app/' }
  }
]
