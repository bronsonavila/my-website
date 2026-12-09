import { Section } from './Section'
import { site } from '@/content/site'

export function AboutSection() {
  return (
    <Section id="about" label="About">
      <div className="max-w-[40rem] space-y-5">
        {site.about.map((paragraph, i) => (
          <p
            className={
              i === 0
                ? 'text-foreground/95 text-[1.125rem] leading-[1.6] tracking-[-0.014em] sm:text-[1.25rem]'
                : 'text-muted-foreground text-[0.9375rem] leading-[1.7] sm:text-[1rem]'
            }
            key={paragraph}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  )
}
