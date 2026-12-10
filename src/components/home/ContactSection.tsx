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
        <div className="space-y-6 text-[0.9375rem]">
          <p className="reveal-item text-muted-foreground" style={{ '--stagger': 0 } as CSSProperties}>
            {site.availability}
          </p>

          <div
            className="reveal-item flex flex-wrap items-baseline gap-x-6 gap-y-2"
            style={{ '--stagger': 1 } as CSSProperties}
          >
            <a
              className="contact-email quiet-link text-[clamp(1.375rem,2.4vw,1.875rem)] tracking-[-0.015em]"
              href={`mailto:${site.email}`}
              id={EMAIL_ID}
            >
              {site.email}
            </a>

            <CopyEmailButton email={site.email} targetId={EMAIL_ID} />
          </div>

          <ul
            className="reveal-item text-muted-foreground flex flex-wrap gap-x-7 gap-y-2"
            style={{ '--stagger': 2 } as CSSProperties}
          >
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
