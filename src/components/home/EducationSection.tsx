import { education } from '@/content/education'
import { Section } from './Section'
import { cn } from '@/lib/utils'
import type { CSSProperties } from 'react'

// Same ledger as Experience: school, credential, year.
export function EducationSection() {
  return (
    <Section id="education" label="Education">
      <ul className="peer-dim border-b text-[0.9375rem]">
        {education.map((school, i) => (
          <li
            className={cn(
              'ledger-row peer-row reveal-item grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 pb-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] sm:gap-x-8',
              i > 0 && 'border-t pt-5'
            )}
            key={school.id}
            style={{ '--stagger': i } as CSSProperties}
          >
            <span className="col-span-2 flex flex-col gap-0.5 sm:col-span-1">
              <span className="text-foreground">{school.name}</span>
              {school.note && <span className="text-faint text-[0.8125rem]">{school.note}</span>}
            </span>
            <span className="text-muted-foreground col-start-1 sm:col-start-2">{school.credential}</span>
            <span className="text-faint col-start-2 text-right font-mono text-[0.8125rem] tabular-nums sm:col-start-3">
              {school.year}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
