import { Section } from './Section'
import { site } from '@/content/site'
import type { CSSProperties } from 'react'

export function AboutSection() {
  return (
    <Section id="about" label="About">
      <div className="max-w-[40rem] space-y-5">
        {site.about.map((paragraph, i) => (
          <p
            className={
              i === 0
                ? 'reveal-item text-foreground/95 text-[1.125rem] leading-[1.6] tracking-[-0.014em] sm:text-[1.25rem]'
                : 'reveal-item text-muted-foreground text-[0.9375rem] leading-[1.7] sm:text-[1rem]'
            }
            key={paragraph}
            style={{ '--stagger': i } as CSSProperties}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  )
}
