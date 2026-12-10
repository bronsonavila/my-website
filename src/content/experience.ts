import { site } from './site'
import type { Role } from './types'

// Newest first. Every number here appears on the resume. `summary` is the one line shown under each role.
export const roles: Role[] = [
  {
    id: 'myhui-ai',
    org: 'Bronson Avila, LLC',
    orgUrl: site.links.consultancy,
    title: 'Principal Engineer, MyHui AI',
    summary:
      "A document Q&A service that I design, build, and run alone. The hard parts: reading scanned and complex pages accurately, checking answer quality, and keeping each customer's data separate.",
    start: '2026-11',
    end: null,
    location: 'Honolulu, HI',
    outcomes: [
      {
        text: 'Built a multi-tenant RAG service for organizations in Hawaii that answers questions from their own documents. Each answer cites the exact page and opens the document with the quote highlighted.'
      },
      {
        text: 'Designed the document pipeline and the AWS infrastructure (CDK) behind a Python/FastAPI back end, with layout-aware extraction so tables and multi-column pages read accurately.'
      },
      {
        text: 'Protected answer quality with regression evaluations and automated tests for tenant isolation and access control. Routed all customer data through zero-data-retention AI models.'
      }
    ],
    tech: ['Python', 'FastAPI', 'AWS CDK', 'RAG', 'LLM Evaluation']
  },
  {
    id: 'technology-consultant',
    org: 'Bronson Avila, LLC',
    orgUrl: site.links.consultancy,
    title: 'Technology Consultant',
    summary:
      'Practical builds for Hawaii clients, often where the cheap fix was the right one: site translation for a nonprofit at a tenth of the commercial price, and an SEO rebuild that took a firm from ~50 to ~1,300 weekly search impressions.',
    start: '2025-10',
    end: null,
    location: 'Honolulu, HI',
    outcomes: [
      {
        text: 'Built a custom translation integration for the Squarespace site of The Legal Clinic, a legal services organization in Hawaii. The Google Cloud Translation API and Cloud Run reduced projected expenses from over $300/month to under $30/month.',
        metric: 'Over $300 → under $30/month'
      },
      {
        text: 'Increased total weekly Google Search impressions from ~50 to ~1,300 with an SEO overhaul for August Law, a Maui law firm, expanding the site into targeted service pages with updated metadata and copy.',
        metric: '~50 → ~1,300'
      },
      {
        text: 'Built Cloudflare R2 presigned image handling for CaseBase, a case management platform for probation agencies, using batched requests and caching to reduce redundant network calls.'
      }
    ],
    tech: ['Google Cloud Translation API', 'Cloud Run', 'Squarespace', 'Ahrefs', 'Cloudflare R2']
  },
  {
    id: 'civicplus',
    org: 'CivicPlus',
    title: 'AI Product Engineer',
    summary:
      'Researched whether AI can turn Excel and Word files into accessible HTML, and tested vision models for chart and image descriptions.',
    start: '2026-07',
    end: '2026-11',
    location: 'Remote',
    outcomes: [
      {
        text: 'Researched using AI to create accessible HTML versions of Excel and Word files for people with disabilities, tested on over 1,000 documents through an automated pipeline.',
        metric: '1,000+ documents'
      },
      {
        text: 'Ran vision-model experiments to find the most accurate and cost-effective way to describe charts and images for screen readers.'
      }
    ],
    tech: ['Vision Models', 'Web Accessibility', 'HTML']
  },
  {
    id: 'klarity-senior',
    org: 'Klarity',
    title: 'Senior Software Engineer',
    summary:
      "Front end of Klarity's contract review platform. Added the in-browser spreadsheet that a $400K Colgate contract needed, and cut build times by three-quarters.",
    start: '2024-03',
    end: '2025-10',
    location: 'Remote',
    outcomes: [
      {
        text: 'Migrated a 5-year-old ejected Create React App codebase to Rsbuild, reducing development server startup from ~25 seconds to ~5 seconds and production builds from ~8 minutes to ~2 minutes. The migration also unblocked a React 16 to 17 upgrade.',
        metric: '~25s → ~5s'
      },
      {
        text: 'Evaluated in-browser spreadsheet solutions and integrated SpreadJS for Excel-like functionality, a key requirement in a $400,000 enterprise contract (Colgate).',
        metric: '$400K'
      },
      {
        text: "Optimized GraphQL queries and added caching with the CacheStorage API on Klarity's contract review platform, reducing network traffic from large, repetitive data fetches."
      }
    ],
    tech: ['React', 'TypeScript', 'GraphQL', 'Rsbuild', 'SpreadJS']
  },
  {
    id: 'klarity',
    org: 'Klarity',
    title: 'Software Engineer',
    summary:
      'Brought the platform up to the accessibility standard that a $600K Google Cloud contract required: the audit, the conformance report, and the fixes.',
    start: '2022-07',
    end: '2024-03',
    location: 'Remote',
    outcomes: [
      {
        text: "Led Klarity's WCAG 2.0 accessibility audit, drafted a VPAT-based Accessibility Conformance Report, and resolved all outstanding issues to help secure a $600,000 enterprise contract (Google Cloud).",
        metric: '$600K'
      },
      {
        text: 'Led the front-end development and design of a demo website with GPT-4 integration on a 3-week deadline.'
      },
      {
        text: 'Led the integration of Sentry error monitoring, which helped engineering and customer success teams find and resolve client-side issues, including complex Okta authentication bugs.'
      }
    ],
    tech: ['React', 'TypeScript', 'WCAG 2.0', 'Sentry', 'Okta']
  },
  {
    id: 'bbot',
    org: 'Bbot',
    orgNote: 'acquired by DoorDash',
    title: 'Software Engineer',
    summary:
      'Rebuilt the app that restaurant guests use to order from their phones, moving it from AngularJS to React, in the product overhaul before DoorDash bought the company.',
    start: '2021-01',
    end: '2022-02',
    location: 'Remote',
    outcomes: [
      {
        text: "Rebuilt the front end of a customer-facing mobile ordering application, migrating the codebase from AngularJS to React with MobX for state management. The rebuild was part of a product overhaul that contributed to the company's acquisition by DoorDash."
      },
      {
        text: 'Developed features for a React Native terminal application operated by back-of-house restaurant staff.'
      },
      {
        text: 'Wrote end-to-end tests in Cypress and maintained documentation in Confluence.'
      }
    ],
    tech: ['React', 'MobX', 'React Native', 'AngularJS', 'Cypress']
  },
  {
    id: 'atlantic-57',
    org: 'The Atlantic',
    orgNote: 'Atlantic 57',
    title: 'Developer',
    summary:
      'Built client sites and data tools. Ran The Cancer Atlas for the American Cancer Society from start to launch, on time and under budget, and automated a data sync that took hours each day.',
    start: '2018-11',
    end: '2021-01',
    location: 'Remote',
    outcomes: [
      {
        text: "Led project management and front-end development for The Cancer Atlas (American Cancer Society), delivering the WordPress site under budget and on time for its unveiling at the 2019 World Cancer Leaders' Summit."
      },
      {
        text: "Built a WordPress plugin and Google Apps Script that synchronize the Open Government Partnership website's PostgreSQL database with 450,000 cells of Google Sheets data. A manual process that once took hours of daily effort now completes within 90 seconds.",
        metric: 'Hours → 90 seconds'
      },
      {
        text: 'Led the front-end development of a single-page application for McChrystal Group, converting Figma mockups into a component library with React and Storybook.'
      }
    ],
    tech: ['React', 'Storybook', 'WordPress', 'Django', 'PostgreSQL']
  }
]
