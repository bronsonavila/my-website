import { Section } from './Section'
import { site } from '@/content/site'

export function AboutSection() {
  return (
    <Section id="about" label="About">
      <div className="text-foreground/90 max-w-[38rem] space-y-5 text-[1.0625rem] leading-[1.7] tracking-[-0.005em]">
        {site.about.map((paragraph, i) => (
          <p className={i === 1 ? 'text-muted-foreground text-[1rem]' : undefined} key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  )
}
