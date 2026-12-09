import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

type SectionHeadingProps = HTMLAttributes<HTMLHeadingElement>

export function SectionHeading({ children, className, ...props }: SectionHeadingProps) {
  return (
    <h2
      className={cn('text-muted-foreground mb-6 font-mono text-xs font-medium tracking-widest uppercase', className)}
      {...props}
    >
      {children}
    </h2>
  )
}
