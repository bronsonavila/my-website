import type { CaseStudyMeta } from '../types'

// One entry per MDX file in this folder: <slug>.mdx renders at /work/<slug>.
export const caseStudies: CaseStudyMeta[] = [
  {
    slug: 'myhui-ai',
    title: 'MyHui AI',
    summary:
      'A multi-tenant RAG service for organizations in Hawaii. It answers questions from their own documents, and each answer cites the exact page.',
    role: 'Principal Engineer',
    period: 'November 2026 to present',
    stack: ['Python', 'FastAPI', 'AWS CDK', 'RAG', 'LLM Evaluation'],
    published: '2026-12'
  }
]
