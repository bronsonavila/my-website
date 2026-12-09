import { CopyEmailButton } from './CopyEmailButton'
import { Section } from './Section'
import { site } from '@/content/site'
import Link from 'next/link'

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
          <p className="text-muted-foreground">{site.availability}</p>

          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <a
              className="quiet-link text-[clamp(1.375rem,2.4vw,1.875rem)] tracking-[-0.015em]"
              href={`mailto:${site.email}`}
              id={EMAIL_ID}
            >
              {site.email}
            </a>

            <CopyEmailButton email={site.email} targetId={EMAIL_ID} />
          </div>

          <ul className="text-muted-foreground flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a className="quiet-link-in" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <footer className="page mt-24 md:mt-36">
        <div className="text-faint flex items-baseline justify-between gap-6 border-t py-6 text-[0.8125rem]">
          <p className="font-mono text-[0.75rem] tracking-[0.04em]">© {new Date().getFullYear()} · Honolulu, HI</p>

          <Link className="quiet-link-in" href="/accessibility">
            Accessibility
          </Link>
        </div>
      </footer>
    </>
  )
}
