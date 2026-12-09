import type { Site } from './types'

export const site: Site = {
  name: 'Bronson Avila',
  url: 'https://bronsonavila.dev',
  title: 'Bronson Avila · Software Engineer',
  description:
    "Full-stack software engineer and former Hawaii attorney. Building MyHui AI, a RAG service that answers questions from an organization's documents with page-level citations.",
  lede: "I practiced law in Hawaii before I became a software engineer. Now I build software that answers questions from an organization's documents and cites the exact page behind each answer.",
  about: [
    "I'm a full-stack software engineer with over 8 years of experience. My current project is MyHui AI, a RAG service for organizations in Hawaii that answers questions from their own documents with page-level citations.",
    "Before that I was an attorney in Hawaii, practicing criminal defense (both public and private), plaintiffs' civil rights litigation, and legislative policy. I still work with the legal field as a consultant for Hawaii legal organizations.",
    'Accessibility is a regular part of my work. I led a WCAG 2.0 audit at Klarity and researched AI-generated accessible versions of Excel and Word files at CivicPlus.'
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
