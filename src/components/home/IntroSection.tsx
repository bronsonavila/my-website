import { site } from '@/content/site'

const SECTIONS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#photos', label: 'Photos' },
  { href: '#contact', label: 'Contact' }
]

export function IntroSection() {
  // The role is the part of the site title after the name ('Bronson Avila · Software Engineer').
  const role = site.title.replace(`${site.name} · `, '')

  return (
    <header>
      <h1 className="font-serif text-5xl leading-none font-medium tracking-tight sm:text-6xl lg:text-7xl">
        {site.name}
      </h1>

      <p className="mt-5 text-lg sm:text-xl">{role}</p>

      <p className="text-muted-foreground mt-1 font-mono text-sm">{site.location}</p>

      <p className="mt-10 max-w-prose font-serif text-2xl leading-snug md:text-3xl">{site.lede}</p>

      <p className="mt-8 font-medium">
        <a className="inline-block py-1 underline decoration-1 underline-offset-4" href={site.resumeHref}>
          Resume (PDF)
        </a>
      </p>

      <nav aria-label="Sections" className="mt-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs tracking-widest uppercase">
          {SECTIONS.map((section) => (
            <li key={section.href}>
              <a className="text-muted-foreground inline-block py-1.5" href={section.href}>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
