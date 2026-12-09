import { CopyEmailButton } from './CopyEmailButton'
import { Section } from './Section'
import { site } from '@/content/site'
import Link from 'next/link'

const EMAIL_ID = 'contact-email'

// 'https://www.bronsonavila.com' → 'bronsonavila.com'
function displayHost(url: string) {
  return new URL(url).hostname.replace(/^www\./, '')
}

export function ContactSection() {
  const links = [
    { href: site.links.github, label: 'GitHub' },
    { href: site.links.linkedin, label: 'LinkedIn' },
    { href: site.links.consultancy, label: displayHost(site.links.consultancy) }
  ]

  return (
    <>
      <Section id="contact" label="Contact">
        <p className="reveal mt-10 max-w-[19ch] font-serif text-[clamp(2.75rem,6.6vw,6.25rem)] leading-[0.95] tracking-[-0.025em]">
          {site.availability}
        </p>

        <div className="reveal grid-12 mt-14 gap-y-8 md:mt-20">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3 md:col-span-7">
            <a
              className="quiet-link text-[clamp(1.25rem,2vw,1.625rem)] tracking-[-0.01em]"
              href={`mailto:${site.email}`}
              id={EMAIL_ID}
            >
              {site.email}
            </a>

            <CopyEmailButton email={site.email} targetId={EMAIL_ID} />
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[0.9375rem] md:col-span-5 md:justify-end md:self-end">
            {links.map((link) => (
              <li key={link.href}>
                <a className="quiet-link-in text-muted-foreground" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <footer className="page mt-32 md:mt-44">
        <div className="text-faint flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t py-7 text-[0.75rem]">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>

          <p>Set in Instrument Serif and Geist</p>

          <ul className="flex gap-x-6">
            <li>
              <Link className="quiet-link-in" href="/accessibility">
                Accessibility
              </Link>
            </li>

            <li>
              <a className="quiet-link-in" href="#main">
                Back to top
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  )
}
