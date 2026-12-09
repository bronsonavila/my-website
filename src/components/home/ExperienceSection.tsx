import { caseStudies } from '@/content/case-studies'
import { roles } from '@/content/experience'
import { SectionHeading } from './SectionHeading'
import { TechList } from '@/components/ProjectCard'
import Link from 'next/link'
import type { Role, YearMonth } from '@/content/types'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// Fixed date column on the left, entry on the right. One column under `md`.
const ROW = 'md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-x-10'

function formatMonth(value: YearMonth) {
  const [year, month] = value.split('-')

  return `${MONTHS[Number(month) - 1]} ${year}`
}

// Consecutive roles at the same org share one ledger entry.
function groupByOrg(items: Role[]) {
  const groups: Role[][] = []

  for (const role of items) {
    const current = groups[groups.length - 1]

    if (current && current[0].org === role.org) {
      current.push(role)
    } else {
      groups.push([role])
    }
  }

  return groups
}

function RoleRow({ role }: { role: Role }) {
  const caseStudy = caseStudies.find((item) => item.slug === role.caseStudy)

  return (
    <li className={ROW}>
      <div className="text-muted-foreground flex flex-wrap gap-x-3 font-mono text-sm leading-7 md:block">
        <p>
          <time dateTime={role.start}>{formatMonth(role.start)}</time>
          <span aria-hidden="true"> – </span>
          <span className="sr-only"> to </span>
          {role.end ? <time dateTime={role.end}>{formatMonth(role.end)}</time> : 'Present'}
        </p>

        <p className="md:text-xs md:leading-5">{role.location}</p>
      </div>

      <div className="min-w-0">
        <h4 className="text-lg leading-7 font-semibold">{role.title}</h4>

        <ul className="text-muted-foreground mt-3 max-w-prose space-y-4 leading-relaxed">
          {role.outcomes.map((outcome) => (
            <li key={outcome.text}>
              {outcome.metric && <p className="text-star font-mono text-sm">{outcome.metric}</p>}

              <p>{outcome.text}</p>
            </li>
          ))}
        </ul>

        <TechList className="mt-5" tech={role.tech} />

        {caseStudy && (
          <p className="mt-3 text-sm font-medium">
            <Link
              className="inline-block py-1 underline decoration-1 underline-offset-4"
              href={`/work/${caseStudy.slug}`}
            >
              Read the {caseStudy.title} case study
            </Link>
          </p>
        )}
      </div>
    </li>
  )
}

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-heading" className="scroll-mt-12" id="experience">
      <SectionHeading id="experience-heading">Experience</SectionHeading>

      <ol className="border-border border-b">
        {groupByOrg(roles).map((group) => {
          const { id, org, orgNote, orgUrl } = group[0]

          return (
            <li className="border-border border-t py-10" key={id}>
              <div className={ROW}>
                <h3 className="font-serif text-2xl leading-tight md:col-start-2">
                  {orgUrl ? (
                    <a className="underline decoration-1 underline-offset-4" href={orgUrl}>
                      {org}
                    </a>
                  ) : (
                    org
                  )}

                  {orgNote && <span className="text-muted-foreground font-sans text-sm"> ({orgNote})</span>}
                </h3>
              </div>

              <ol className="mt-5 space-y-10">
                {group.map((role) => (
                  <RoleRow key={role.id} role={role} />
                ))}
              </ol>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
