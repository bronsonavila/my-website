import { roles } from '@/content/experience'
import { Section } from './Section'
import { site } from '@/content/site'
import { cn, noWidow } from '@/lib/utils'
import type { CSSProperties } from 'react'
import type { Role } from '@/content/types'

// '2024-03' → '2024'. A role that starts and ends in one year shows that year once.
function years(role: Role) {
  const start = role.start.slice(0, 4)
  const end = role.end ? role.end.slice(0, 4) : 'Now'

  return start === end ? start : `${start}–${end}`
}

type OrgGroup = {
  org: string
  orgNote?: string
  roles: Role[]
}

// Group consecutive roles at the same organization so hovering any role keeps its org in focus.
const groups: OrgGroup[] = []
for (const role of roles) {
  const last = groups[groups.length - 1]
  if (last && last.org === role.org) {
    last.roles.push(role)
  } else {
    groups.push({ org: role.org, orgNote: role.orgNote, roles: [role] })
  }
}

// A ledger: organization, role, years, and one line on what the work was.
export function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      <ol className="border-b text-[0.9375rem]">
        {groups.map((group, groupIndex) => (
          <li
            className={cn(
              'org-row sheen-row peer-row reveal-item grid grid-cols-1 gap-y-1.5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:items-baseline sm:gap-x-8',
              groupIndex > 0 && 'border-t',
              groupIndex === 0 ? 'pt-0 pb-5' : 'py-5'
            )}
            key={group.org}
            style={{ '--stagger': groupIndex } as CSSProperties}
          >
            <div className="flex flex-col gap-0.5">
              <span className="org-name text-foreground font-medium">{group.org}</span>
              {group.orgNote && <span className="text-faint text-[0.8125rem]">{group.orgNote}</span>}
            </div>

            <div className={cn('flex flex-col', group.roles.length > 1 && 'gap-y-4')}>
              {group.roles.map((role) => (
                <div
                  className="role-entry grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1"
                  key={role.id}
                >
                  <span className="role-title text-foreground/90">{role.title}</span>
                  <span className="role-years text-faint text-right font-mono text-[0.8125rem] tabular-nums">
                    {years(role)}
                  </span>
                  <span className="role-summary text-muted-foreground col-span-2 max-w-[34rem] text-[0.875rem] leading-[1.6] text-pretty sm:col-span-1">
                    {noWidow(role.summary)}
                  </span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <p className="reveal-item mt-6 text-[0.9375rem]" style={{ '--stagger': groups.length } as CSSProperties}>
        <a
          className="resume-link quiet-link text-muted-foreground group inline-flex items-center gap-2"
          href={site.resumeHref}
          rel="noopener noreferrer"
          target="_blank"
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
