import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { caseStudies } from '@/content/case-studies'
import type { CaseStudyMeta } from '@/content/types'

const CASE_STUDIES_DIR = path.join(process.cwd(), 'src', 'content', 'case-studies')

export type CaseStudy = {
  meta: CaseStudyMeta
  source: string
}

export function getAllCaseStudies(): CaseStudyMeta[] {
  return caseStudies
}

export function getCaseStudyMeta(slug: string): CaseStudyMeta | undefined {
  return caseStudies.find((study) => study.slug === slug)
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const meta = getCaseStudyMeta(slug)
  if (!meta) return null

  const filePath = path.join(CASE_STUDIES_DIR, `${meta.slug}.mdx`)
  const source = await readFile(filePath, 'utf8')

  return { meta, source }
}
