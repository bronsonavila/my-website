import type { Role } from './types'

// Newest first. `summary` is the one line shown under each role.
export const roles: Role[] = [
  {
    id: 'myhui-ai',
    org: 'Self-employed',
    title: 'Principal Engineer, MyHui AI',
    summary:
      'Founded MyHui AI to help Hawaii organizations get answers from their own handbooks and policies. I run the whole business alone and build everything from the product to the servers it runs on.',
    start: '2026-11',
    end: null
  },
  {
    id: 'technology-consultant',
    org: 'Self-employed',
    title: 'Technology Consultant',
    summary:
      "Built websites and small tools for Hawaii businesses and nonprofits. These include low‑cost translation for a nonprofit's site and an SEO overhaul that made a law firm far more visible in Google Search.",
    start: '2025-10',
    end: null
  },
  {
    id: 'civicplus',
    org: 'CivicPlus',
    title: 'AI Product Engineer',
    summary:
      'Ran a feasibility study on whether AI could turn Excel and Word files into web pages that work with screen readers. The goal was to help local governments make their public documents usable for people with disabilities.',
    start: '2026-07',
    end: '2026-11'
  },
  {
    id: 'klarity-senior',
    org: 'Klarity',
    title: 'Senior Software Engineer',
    summary:
      "Built features for Klarity's AI contract review platform used by enterprise customers such as Google Cloud and Colgate. Led an accessibility audit and added an Excel‑like spreadsheet that helped secure both contracts.",
    start: '2022-07',
    end: '2025-10'
  },
  {
    id: 'bbot',
    org: 'Bbot',
    orgNote: 'acquired by DoorDash',
    title: 'Software Engineer',
    summary:
      'Rebuilt the screens restaurant guests used to order on their phones without waiting for a server. The rebuild was part of the product overhaul that contributed to the acquisition of Bbot by DoorDash.',
    start: '2021-01',
    end: '2022-02'
  },
  {
    id: 'atlantic-57',
    org: 'The Atlantic',
    orgNote: 'Atlantic 57',
    title: 'Developer',
    summary:
      "Built websites and interactive data projects for clients of The Atlantic's creative studio such as the American Cancer Society, the Open Government Partnership and McChrystal Group.",
    start: '2018-11',
    end: '2021-01'
  }
]
