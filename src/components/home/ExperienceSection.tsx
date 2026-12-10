'use client'

import { useState, type CSSProperties } from 'react'
import { roles } from '@/content/experience'
import { Section } from './Section'
import { site } from '@/content/site'
import { cn } from '@/lib/utils'
import type { Role } from '@/content/types'

type RoleDetail = {
  highlights: string[]
  tech: string[]
}

// Concise, resume-verified highlights revealed on demand so the resting ledger stays brief.
const ROLE_DETAILS: Record<string, RoleDetail> = {
  'myhui-ai': {
    highlights: [
      'Built a multi-tenant RAG service for organizations in Hawaii that answers questions from their own documents with exact page citations and highlighted quotes.',
      'Designed the layout-aware extraction pipeline, Python/FastAPI back end, AWS CDK infrastructure, regression evaluations, and zero-data-retention model routing.'
    ],
    tech: ['Python', 'FastAPI', 'AWS CDK', 'RAG', 'LLM Evaluation']
  },
  'technology-consultant': {
    highlights: [
      'Built a Google Cloud Translation and Cloud Run integration for The Legal Clinic, cutting projected translation costs from over $300/month to under $30/month.',
      'Grew weekly Google Search impressions from ~50 to ~1,300 for August Law (Maui), and built batched Cloudflare R2 presigned image handling for CaseBase.'
    ],
    tech: ['Google Cloud', 'Cloud Run', 'Cloudflare R2', 'SEO']
  },
  civicplus: {
    highlights: [
      'Researched AI pipelines converting Excel and Word files into structured HTML, tested across 1,000+ documents through an automated pipeline.',
      'Ran vision-model experiments to accurately and cost-effectively describe charts and embedded figures.'
    ],
    tech: ['Vision Models', 'HTML', 'Automated Pipelines']
  },
  'klarity-senior': {
    highlights: [
      'Migrated a 5-year-old ejected Create React App codebase to Rsbuild, cutting dev startup from ~25s to ~5s and production builds from ~8m to ~2m.',
      'Integrated SpreadJS for Excel-like spreadsheets (a key requirement in a $400K Colgate contract) and added CacheStorage caching for GraphQL queries.'
    ],
    tech: ['React', 'TypeScript', 'GraphQL', 'Rsbuild', 'SpreadJS']
  },
  klarity: {
    highlights: [
      'Led front-end development and design of a demo website with GPT-4 integration on a 3-week deadline.',
      'Led Sentry error-monitoring integration to help engineering and customer success resolve client-side and Okta authentication bugs.'
    ],
    tech: ['React', 'TypeScript', 'GPT-4', 'Sentry', 'Okta']
  },
  bbot: {
    highlights: [
      'Rebuilt the customer-facing mobile ordering app from AngularJS to React and MobX ahead of the company’s acquisition by DoorDash.',
      'Developed features for a React Native back-of-house restaurant terminal app and wrote end-to-end Cypress test suites.'
    ],
    tech: ['React', 'MobX', 'React Native', 'Cypress']
  },
  'atlantic-57': {
    highlights: [
      'Built a WordPress plugin and Google Apps Script syncing 450,000 Google Sheets cells with PostgreSQL for Open Government Partnership, cutting hours of daily work to 90 seconds.',
      'Led front-end delivery for American Cancer Society’s Cancer Atlas and built a React/Storybook component library and Django/Wagtail CMS integration for McChrystal Group.'
    ],
    tech: ['React', 'Storybook', 'Django', 'PostgreSQL']
  }
}

// '2024-03' → '2024'. A role that starts and ends in one year shows that year once.
function years(role: Role) {
  const start = role.start.slice(0, 4)
  const end = role.end ? role.end.slice(0, 4) : 'Now'

  return start === end ? start : `${start}–${end}`
}

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <Section id="experience" label="Experience">
      <ol className="peer-dim border-b text-[0.9375rem]">
        {roles.map((role, i) => {
          const sameOrg = roles[i - 1]?.org === role.org
          const nextSameOrg = roles[i + 1]?.org === role.org
          const detail = ROLE_DETAILS[role.id]
          const isOpen = openId === role.id
          const panelId = `role-panel-${role.id}`

          return (
            <li
              className={cn('exp-item peer-row reveal-item relative', i > 0 && !sameOrg && 'border-t')}
              data-open={isOpen ? '' : undefined}
              key={role.id}
              style={{ '--stagger': i } as CSSProperties}
            >
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className={cn(
                  'exp-trigger sheen-row group grid w-full grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 text-left sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] sm:gap-x-8',
                  i === 0 ? 'pt-0' : sameOrg ? 'pt-2 sm:pt-2.5' : 'pt-5',
                  nextSameOrg && !isOpen ? 'pb-1.5 sm:pb-2' : 'pb-5'
                )}
                onClick={() => setOpenId((current) => (current === role.id ? null : role.id))}
                type="button"
              >
                {/* Consecutive roles at one org name it once and group tightly beneath it. */}
                <span
                  className={sameOrg ? 'max-sm:hidden sm:invisible' : 'col-span-2 flex flex-col gap-0.5 sm:col-span-1'}
                >
                  <span className="text-foreground">{role.org}</span>
                  {role.orgNote && <span className="text-faint text-[0.8125rem]">{role.orgNote}</span>}
                </span>
                <span className="exp-title text-muted-foreground group-hover:text-foreground col-start-1 transition-colors duration-300 motion-reduce:transition-none sm:col-start-2">
                  {role.title}
                </span>
                <span className="text-faint col-start-2 inline-flex items-baseline justify-end gap-3 text-right font-mono text-[0.8125rem] tabular-nums sm:col-start-3">
                  <span className="group-hover:text-foreground transition-colors duration-300 motion-reduce:transition-none">
                    {years(role)}
                  </span>
                  <span aria-hidden="true" className="exp-plus">
                    +
                  </span>
                </span>
              </button>

              {detail && (
                <div className="exp-drawer" data-open={isOpen ? '' : undefined} id={panelId}>
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 pb-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-x-8">
                      <div className="space-y-3 sm:col-start-2">
                        <ul className="text-muted-foreground space-y-2 text-[0.875rem] leading-[1.65]">
                          {detail.highlights.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                        <p className="text-faint font-mono text-[0.75rem] tracking-[0.03em]">
                          {detail.tech.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <p className="reveal-item mt-6 text-[0.9375rem]" style={{ '--stagger': roles.length } as CSSProperties}>
        <a
          className="resume-link quiet-link text-muted-foreground group inline-flex items-center gap-2"
          href={site.resumeHref}
        >
          <span>Resume (PDF)</span>
          <span aria-hidden="true" className="row-arrow font-mono text-xs">
            <span>↗</span>
            <span>↗</span>
          </span>
        </a>
      </p>
    </Section>
  )
}
