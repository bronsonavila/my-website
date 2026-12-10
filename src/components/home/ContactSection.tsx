import { ContactForm } from './ContactForm'
import { CopyEmailButton } from './CopyEmailButton'
import { Section } from './Section'
import { site } from '@/content/site'
import type { CSSProperties } from 'react'

const EMAIL_ID = 'contact-email'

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

          <div
            className="reveal-item mt-12 flex flex-col items-start gap-x-7 gap-y-4 sm:flex-row sm:flex-wrap sm:items-center md:mt-14"
            style={{ '--stagger': 2 } as CSSProperties}
          >
            <div className="flex items-center gap-x-3">
              <a
                className="contact-email quiet-link-in text-muted-foreground"
                href={`mailto:${site.email}`}
                id={EMAIL_ID}
              >
                {site.email}
              </a>
              <CopyEmailButton email={site.email} targetId={EMAIL_ID} />
            </div>

            <ul className="text-muted-foreground flex flex-wrap gap-x-7 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a className="ext-link group inline-flex items-center gap-1.5" href={link.href}>
                    <span className="quiet-link-in">{link.label}</span>
                    <span aria-hidden="true" className="row-arrow text-faint font-mono text-[0.6875rem]">
                      <span>↗</span>
                      <span>↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <footer className="page mt-24 md:mt-36">
        <div className="text-faint flex items-baseline justify-between gap-6 border-t py-6 text-[0.8125rem]">
          <p className="font-mono text-[0.75rem] tracking-[0.04em]">© {new Date().getFullYear()} · Honolulu, HI</p>
          <a
            className="top-link group inline-flex items-baseline gap-1.5 font-mono text-[0.75rem] tracking-[0.04em] transition-colors duration-300"
            href="#top"
          >
            <span>Top</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              ↑
            </span>
          </a>
        </div>
      </footer>
    </>
  )
}
