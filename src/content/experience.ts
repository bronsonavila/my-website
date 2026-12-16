import type { Role } from './types'

// Newest first. `summary` is the one line shown under each role.
export const roles: Role[] = [
  {
    id: 'myhui-ai',
    org: 'Self-employed',
    title: 'Principal Engineer, MyHui AI',
    summary:
      'Building a service for Hawaii organizations that answers questions from their own documents. Each answer cites the exact page and opens the document with the quote highlighted.',
    start: '2026-11',
    end: null
  },
  {
    id: 'technology-consultant',
    org: 'Self-employed',
    title: 'Technology Consultant',
    summary:
      'Building websites, apps and AI tools for Hawaii organizations. Projects include a website translation tool for a nonprofit and Google Search improvements for a Maui law firm.',
    start: '2025-10',
    end: null
  },
  {
    id: 'civicplus',
    org: 'CivicPlus',
    title: 'AI Product Engineer',
    summary:
      'Researched how AI can turn Excel and Word files into accessible web pages for people with disabilities. Compared ways to describe charts and images for screen readers by accuracy and cost.',
    start: '2026-07',
    end: '2026-11'
  },
  {
    id: 'klarity-senior',
    org: 'Klarity',
    title: 'Senior Software Engineer',
    summary:
      "Built features for Klarity's AI contract review software used by enterprise customers such as Google Cloud and Colgate. Led an accessibility audit and integrated Excel-like spreadsheet features, which helped win both contracts.",
    start: '2022-07',
    end: '2025-10'
  },
  {
    id: 'bbot',
    org: 'Bbot',
    orgNote: 'acquired by DoorDash',
    title: 'Software Engineer',
    summary:
      'Rebuilt the customer-facing side of a mobile app for ordering food at restaurants. Also built features for an app used by restaurant staff.',
    start: '2021-01',
    end: '2022-02'
  },
  {
    id: 'atlantic-57',
    org: 'The Atlantic',
    orgNote: 'Atlantic 57',
    title: 'Developer',
    summary:
      "Built websites and web apps for clients of The Atlantic's creative consultancy such as the American Cancer Society, the Open Government Partnership and the U.S. Chamber of Commerce.",
    start: '2018-11',
    end: '2021-01'
  }
]
