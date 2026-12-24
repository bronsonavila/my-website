import type { Project } from './types'
import { projectImages } from './galleries.generated'

// Display order.
export const projects: Project[] = [
  {
    slug: 'myhui-ai',
    name: 'MyHui AI',
    hook: 'Helps Hawaii organizations such as condo associations, management companies, schools and nonprofits find answers in their own documents. Each answer opens the exact page with the quoted passage highlighted.',
    links: { live: 'https://www.myhui.ai/' },
    image: {
      ...projectImages['myhui-ai'],
      alt: 'MyHui AI demo: an answer about pet rules with its citations, beside the cited House Rules page with the quoted rule highlighted.'
    }
  },
  {
    slug: 'hi-lane-ai',
    name: 'HI Lane AI',
    hook: 'See how lane closures across Hawaii affect your drive. Set your start and end points to see each closure on your route, and compare departure times.',
    links: { live: 'https://www.hilane.ai/' },
    image: {
      ...projectImages['hi-lane-ai'],
      alt: 'HI Lane AI: a drive from Kapolei to Hawaii Kai with its lane closures by departure time, beside a map of the route with the closures marked.'
    }
  },
  {
    slug: 'hawaii-attorney-database',
    name: 'Hawaii Attorney Database',
    hook: 'Search and visualize data on 12,000+ attorneys licensed in Hawaii. Look up any attorney or review statistics across a century of bar admissions.',
    links: { live: 'https://www.hawaiiattorneydatabase.com/' },
    image: {
      ...projectImages['hawaii-attorney-database'],
      alt: 'Hawaii Attorney Database: a bar chart of Hawaii bar admissions by year, 1917 to the present.'
    }
  },
  {
    slug: 'gptodo',
    name: 'GPToDo',
    hook: 'Turn a photo of a list into a checklist you can edit and sort. Works with handwriting, printed pages and screenshots.',
    links: { live: 'https://gptodo.app/' },
    image: {
      ...projectImages['gptodo'],
      alt: 'GPToDo: a photo of a handwritten list on notepaper, beside the checklist made from it, with the crossed-out item checked off.'
    }
  }
]
