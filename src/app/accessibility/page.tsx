import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { site } from '@/content/site'

export const metadata: Metadata = {
  title: 'Accessibility',
  description: 'What this site does to meet WCAG 2.2 Level AA, what is not finished, and how to report a problem.'
}

const H2 = 'text-foreground mt-14 mb-4 font-serif text-2xl font-normal tracking-tight sm:text-3xl'
const LINK = 'text-star decoration-star/40 hover:decoration-star underline underline-offset-4'
const LIST = 'text-foreground/90 my-4 list-disc space-y-2 pl-5 leading-relaxed'
const PARAGRAPH = 'text-foreground/90 my-4 leading-relaxed'

function Key({ children }: { children: ReactNode }) {
  return <kbd className="text-foreground text-[0.9em]">{children}</kbd>
}

export default function AccessibilityPage() {
  return (
    <main id="main" className="max-w-showcase mx-auto px-6 pt-10 pb-24 font-sans md:px-8 md:pt-16 md:pb-32">
      <div className="mx-auto max-w-prose">
        <nav aria-label="Back to home" className="mb-10">
          <Link
            href="/"
            className="text-muted-foreground hover:text-star inline-flex items-center gap-1.5 text-sm transition-colors motion-reduce:transition-none"
          >
            <span aria-hidden="true">←</span>
            <span>{site.name}</span>
          </Link>
        </nav>

        <article>
          <header className="border-border border-b pb-10">
            <h1 className="text-foreground font-serif text-4xl font-normal tracking-tight sm:text-5xl">
              Accessibility
            </h1>

            <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
              I want everyone to be able to read this site and use everything on it. My target is WCAG 2.2 Level AA.
            </p>
          </header>

          <section aria-labelledby="features-heading">
            <h2 className={H2} id="features-heading">
              What the site does
            </h2>

            <ul className={LIST}>
              <li>
                A &ldquo;Skip to content&rdquo; link is the first stop when you press <Key>Tab</Key> on any page.
              </li>
              <li>Links and buttons show a visible outline when they have keyboard focus.</li>
              <li>
                The photo galleries work from the keyboard. The left and right arrow keys change the photo.{' '}
                <Key>Escape</Key> closes the gallery, and focus returns to the button that opened it.
              </li>
              <li>
                Screen readers announce your place in a gallery as you move, for example &ldquo;Photo 3 of 18&rdquo;.
              </li>
              <li>On a touch screen, swipe left or right to change the photo.</li>
              <li>The browser Back button closes an open gallery.</li>
              <li>
                The sky in the background moves slowly. It stays still if your device asks for reduced motion, and on
                small screens. It pauses while a gallery is open.
              </li>
              <li>Images have alt text.</li>
            </ul>
          </section>

          <section aria-labelledby="limitations-heading">
            <h2 className={H2} id="limitations-heading">
              Known limitations
            </h2>

            <ul className={LIST}>
              <li>
                27 of the 83 gallery photos have no caption yet. Until I write them, their alt text is a generic label
                such as &ldquo;Kyiv photo 3&rdquo;.
              </li>
              <li>
                The{' '}
                <Link className={LINK} href="/work/myhui-ai">
                  MyHui AI case study
                </Link>{' '}
                has placeholders where a screenshot and a screen recording will go. Each one is labelled as a
                placeholder and describes what will appear there.
              </li>
            </ul>
          </section>

          <section aria-labelledby="report-heading">
            <h2 className={H2} id="report-heading">
              Report a problem
            </h2>

            <p className={PARAGRAPH}>
              If anything on this site is hard to use, email me at{' '}
              <a className={LINK} href={`mailto:${site.email}`}>
                {site.email}
              </a>
              . It helps to know the page and the browser or assistive technology you were using.
            </p>
          </section>
        </article>

        <footer className="border-border mt-16 border-t pt-8">
          <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
            Last reviewed: <time dateTime="2026-12">December 2026</time>.
          </p>
        </footer>
      </div>
    </main>
  )
}
