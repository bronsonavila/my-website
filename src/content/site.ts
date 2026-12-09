import type { Site } from './types'

export const site: Site = {
  name: 'Bronson Avila',
  url: 'https://bronsonavila.dev',
  title: 'Bronson Avila · Software Engineer',
  description:
    "Full-stack software engineer and former Hawaii attorney. Building MyHui AI, a RAG service that answers questions from an organization's documents with page-level citations.",
  lede: 'Software engineer and former attorney, based in Honolulu.',
  about: [
    "I've built web applications for eight years, mostly in React and TypeScript. Right now I'm building MyHui AI, which answers questions from an organization's own documents and cites the page each answer comes from.",
    'Before software, I practiced law in Hawaii: criminal defense, civil rights litigation and legislative policy.'
  ],
  location: 'Honolulu, HI · HST',
  availability: 'For engineering opportunities, get in touch.',
  resumeHref: '/resume.pdf',
  email: 'bronson.avila@gmail.com',
  links: {
    github: 'https://github.com/bronsonavila',
    linkedin: 'https://linkedin.com/in/bronsonavila',
    consultancy: 'https://www.bronsonavila.com'
  }
}
