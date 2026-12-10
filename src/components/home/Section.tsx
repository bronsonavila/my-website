import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type SectionProps = {
  children: ReactNode
  className?: string
  id: string
  label: string
}

// A quiet hairline rule and monospace label in the left column; the content takes the rest.
export function Section({ children, className, id, label }: SectionProps) {
  const headingId = `${id}-heading`

  return (
    <section
      aria-labelledby={headingId}
      className={cn('page scroll-mt-4 pt-16 md:-scroll-mt-4 md:pt-24', className)}
      id={id}
    >
      <div className="section-frame grid-12 gap-y-6 border-t pt-7 md:pt-9">
        <h2 className="label md:col-span-3 md:pt-0.5" id={headingId}>
          {label}
        </h2>

        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  )
}
