import { ContactForm } from './ContactForm'
import { Section } from './Section'
import { site } from '@/content/site'
import type { CSSProperties } from 'react'

export function ContactSection() {
  const links = [
    { href: site.links.github, label: 'GitHub' },
    { href: site.links.linkedin, label: 'LinkedIn' },
    { href: site.links.consultancy, label: 'Consulting' }
  ]

  return (
    <>
      <Section id="contact" label="Contact">
        <div className="text-[0.9375rem]">
          <p className="reveal-item text-muted-foreground" style={{ '--stagger': 0 } as CSSProperties}>
            {site.availability}
          </p>

          <div className="reveal-item mt-7 md:mt-9" style={{ '--stagger': 1 } as CSSProperties}>
            <ContactForm />
          </div>
        </div>
      </Section>

      <footer className="page mt-24 md:mt-36">
        <div className="text-faint flex flex-col items-start gap-y-3 border-t py-6 font-mono text-[0.75rem] tracking-[0.04em] sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-6">
          <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  className="group inline-flex items-baseline gap-1.5 whitespace-nowrap transition-colors duration-300 motion-reduce:transition-none"
                  href={link.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="quiet-link-in">{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="sm:order-first">© {new Date().getFullYear()} · Honolulu, HI</p>
        </div>
      </footer>
    </>
  )
}
