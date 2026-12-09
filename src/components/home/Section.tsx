import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type SectionProps = {
  aside?: ReactNode
  children: ReactNode
  className?: string
  id: string
  label: string
}

// Every section opens on a hairline with a small label on the left and an optional note on the right.
export function Section({ aside, children, className, id, label }: SectionProps) {
  const headingId = `${id}-heading`

  return (
    <section aria-labelledby={headingId} className={cn('page scroll-mt-8 pt-28 md:pt-44', className)} id={id}>
      <div className="reveal flex items-baseline justify-between gap-6 border-t pt-5">
        <h2 className="label" id={headingId}>
          {label}
        </h2>

        {aside && <p className="label">{aside}</p>}
      </div>

      <div className="mt-6 md:mt-10">{children}</div>
    </section>
  )
}
