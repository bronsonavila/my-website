import { Section } from './Section'
import { site } from '@/content/site'

export function AboutSection() {
  return (
    <Section id="about" label="About">
      <div className="reveal text-muted-foreground max-w-[36rem] space-y-5 text-[1rem] leading-[1.7]">
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
