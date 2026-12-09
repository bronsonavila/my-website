import { caseStudies } from '@/content/case-studies'
import { roles } from '@/content/experience'
import { Section } from './Section'
import { site } from '@/content/site'
import Link from 'next/link'
import type { Role } from '@/content/types'

// '2024-03' → '2024'. A role that starts and ends in one year shows that year once.
function years(role: Role) {
  const start = role.start.slice(0, 4)
  const end = role.end ? role.end.slice(0, 4) : 'Present'

  return start === end ? start : `${start} – ${end}`
}

// Consecutive roles at the same org share one entry.
function groupByOrg(items: Role[]) {
  const groups: Role[][] = []

  for (const role of items) {
    const current = groups[groups.length - 1]

    if (current && current[0].org === role.org) current.push(role)
    else groups.push([role])
  }

  return groups
}

export function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      <ol className="border-b [&>li:first-child]:border-t-0">
        {groupByOrg(roles).map((group) => {
          const { id, org, orgNote, orgUrl } = group[0]

          return (
            <li className="reveal grid-12 gap-y-6 border-t py-9 md:py-12" key={id}>
              <div className="md:col-span-4">
                <h3 className="font-serif text-[2rem] leading-none tracking-[-0.01em]">
                  {orgUrl ? (
                    <a className="quiet-link-in" href={orgUrl}>
                      {org}
                    </a>
                  ) : (
                    org
                  )}
                </h3>

                {orgNote && <p className="text-faint mt-2 text-[0.8125rem]">{orgNote}</p>}
              </div>

              <ol className="space-y-8 md:col-span-8">
                {group.map((role) => {
                  const caseStudy = caseStudies.find((item) => item.slug === role.caseStudy)

                  return (
                    <li className="grid gap-x-8 gap-y-2 sm:grid-cols-8" key={role.id}>
                      <div className="sm:col-span-3">
                        <p className="text-[0.9375rem] leading-6">{role.title}</p>

                        <p className="text-faint font-mono text-[0.75rem] leading-6 tabular-nums">{years(role)}</p>
                      </div>

                      <div className="sm:col-span-5">
                        <p className="text-muted-foreground text-[0.9375rem] leading-[1.7]">{role.summary}</p>

                        {caseStudy && (
                          <Link
                            className="quiet-link mt-3 inline-block text-[0.8125rem]"
                            href={`/work/${caseStudy.slug}`}
                          >
                            Read the case study
                          </Link>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ol>
            </li>
          )
        })}
      </ol>

      <div className="grid-12 mt-10">
        <p className="text-[0.9375rem] md:col-span-8 md:col-start-5">
          <a className="quiet-link" href={site.resumeHref}>
            Full resume (PDF)
          </a>
        </p>
      </div>
    </Section>
  )
}
