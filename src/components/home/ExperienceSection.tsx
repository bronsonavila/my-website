import { roles } from '@/content/experience'
import { Section } from './Section'
import { site } from '@/content/site'
import type { Role } from '@/content/types'

// '2024-03' → '2024'. A role that starts and ends in one year shows that year once.
function years(role: Role) {
  const start = role.start.slice(0, 4)
  const end = role.end ? role.end.slice(0, 4) : 'Now'

  return start === end ? start : `${start}–${end}`
}

export function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      <ol className="border-b text-[0.9375rem] [&>li:first-child]:border-t-0 [&>li:first-child]:pt-0">
        {roles.map((role, i) => {
          const sameOrg = roles[i - 1]?.org === role.org

          return (
            <li
              className="grid gap-x-8 gap-y-1 border-t py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] sm:items-baseline"
              key={role.id}
            >
              {/* Consecutive roles at one org name it once. */}
              <span className={sameOrg ? 'max-sm:hidden sm:invisible' : 'flex flex-col gap-0.5'}>
                <span className="text-foreground">{role.org}</span>
                {role.orgNote && <span className="text-faint text-[0.8125rem]">{role.orgNote}</span>}
              </span>
              <span className="text-muted-foreground">{role.title}</span>
              <span className="text-faint font-mono text-[0.8125rem] tabular-nums">{years(role)}</span>
            </li>
          )
        })}
      </ol>

      <p className="mt-6 text-[0.9375rem]">
        <a className="quiet-link text-muted-foreground inline-flex items-baseline gap-2" href={site.resumeHref}>
          <span>Resume (PDF)</span>
          <span aria-hidden="true" className="font-mono text-xs">
            ↗
          </span>
        </a>
      </p>
    </Section>
  )
}
