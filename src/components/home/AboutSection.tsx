import { SectionHeading } from './SectionHeading'
import { site } from '@/content/site'

export function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="scroll-mt-12" id="about">
      <SectionHeading id="about-heading">About</SectionHeading>

      <div className="text-muted-foreground max-w-prose space-y-5 text-lg leading-relaxed">
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
