import type { ReactNode } from 'react'

export type DecisionProps = {
  title: string
  children: ReactNode
}

function toHeadingId(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return slug ? `decision-${slug}` : 'decision'
}

export function Decision({ title, children }: DecisionProps) {
  const headingId = toHeadingId(title)

  return (
    <section aria-labelledby={headingId} className="border-border my-8 border-t pt-6">
      <h3 id={headingId} className="text-foreground text-xl font-medium tracking-tight">
        {title}
      </h3>

      <div className="mt-4 space-y-3">{children}</div>
    </section>
  )
}
