import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type SectionProps = {
  children: ReactNode
  className?: string
  id: string
  label: string
}

// A small label in the left column; the content takes the rest.
export function Section({ children, className, id, label }: SectionProps) {
  const headingId = `${id}-heading`

  return (
    <section
      aria-labelledby={headingId}
      className={cn('page grid-12 scroll-mt-10 gap-y-6 pt-20 md:pt-28', className)}
      id={id}
    >
      <h2 className="reveal text-faint text-[0.875rem] md:col-span-3" id={headingId}>
        {label}
      </h2>

      <div className="min-w-0 md:col-span-9">{children}</div>
    </section>
  )
}
