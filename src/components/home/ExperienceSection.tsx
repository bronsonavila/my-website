import { roles } from '@/content/experience'
import { Section } from './Section'
import { site } from '@/content/site'
import { cn } from '@/lib/utils'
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
      <ol className="border-b text-[0.9375rem]">
        {roles.map((role, i) => {
          const sameOrg = roles[i - 1]?.org === role.org
          const nextSameOrg = roles[i + 1]?.org === role.org

          return (
            <li
              className={cn(
                'ledger-row grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] sm:gap-x-8',
                i > 0 && !sameOrg && 'border-t',
                i === 0 ? 'pt-0' : sameOrg ? 'pt-2 sm:pt-2.5' : 'pt-5',
                nextSameOrg ? 'pb-1.5 sm:pb-2' : 'pb-5'
              )}
              key={role.id}
            >
              {/* Consecutive roles at one org name it once and group tightly beneath it. */}
              <span
                className={sameOrg ? 'max-sm:hidden sm:invisible' : 'col-span-2 flex flex-col gap-0.5 sm:col-span-1'}
              >
                <span className="text-foreground">{role.org}</span>
                {role.orgNote && <span className="text-faint text-[0.8125rem]">{role.orgNote}</span>}
              </span>
              <span className="text-muted-foreground col-start-1 sm:col-start-2">{role.title}</span>
              <span className="text-faint col-start-2 text-right font-mono text-[0.8125rem] tabular-nums sm:col-start-3">
                {years(role)}
              </span>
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
