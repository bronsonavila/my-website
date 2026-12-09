import { CopyEmailButton } from './CopyEmailButton'
import { SectionHeading } from './SectionHeading'
import { site } from '@/content/site'
import { SocialLinks } from './SocialLinks'
import Link from 'next/link'

const EMAIL_ID = 'contact-email'

export function ContactSection() {
  return (
    <section aria-labelledby="contact-heading" className="scroll-mt-12" id="contact">
      <SectionHeading id="contact-heading">Contact</SectionHeading>

      <p className="max-w-prose font-serif text-2xl leading-snug md:text-3xl">{site.availability}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          className="inline-block py-1 font-mono text-base underline decoration-1 underline-offset-4 sm:text-lg"
          href={`mailto:${site.email}`}
          id={EMAIL_ID}
        >
          {site.email}
        </a>

        <CopyEmailButton email={site.email} targetId={EMAIL_ID} />
      </div>

      <SocialLinks className="mt-5" />

      <footer className="border-border text-muted-foreground mt-20 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t pt-6 text-sm">
        <p>Built with Next.js, TypeScript, and Tailwind CSS. Set in Newsreader and Geist.</p>

        <Link className="inline-block py-1 underline decoration-1 underline-offset-4" href="/accessibility">
          Accessibility
        </Link>
      </footer>
    </section>
  )
}
