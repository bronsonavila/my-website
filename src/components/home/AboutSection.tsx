import { Section } from './Section'
import { site } from '@/content/site'

export function AboutSection() {
  return (
    <Section id="about" label="About">
      <div className="grid-12 pt-6 md:pt-10">
        <div className="reveal text-muted-foreground space-y-6 text-[1.0625rem] leading-[1.75] md:col-span-6 md:col-start-5">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  )
}
