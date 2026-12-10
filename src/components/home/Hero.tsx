import { Folio } from './Folio'
import { ThemeToggle } from './ThemeToggle'
import { site } from '@/content/site'
import { Fragment } from 'react'
import type { CSSProperties } from 'react'

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience', desktopOnly: true },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' }
]

const order = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  return (
    <header
      className="hero-surface relative isolate flex h-[min(86svh,54rem)] min-h-[34rem] flex-col md:h-[min(90svh,54rem)]"
      data-hero
      id="top"
    >
      <Folio className="folio pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <div
        className="page relative flex items-baseline justify-between gap-4 pt-6 text-[0.8125rem] sm:text-[0.875rem] md:pt-8"
        data-folio-top
      >
        <h1 className="rise font-medium tracking-[-0.01em]" style={order(0)}>
          {site.name}
        </h1>

        <nav aria-label="Sections" className="rise" style={order(1)}>
          <ul className="text-muted-foreground flex gap-x-5 sm:gap-x-7">
            {NAV.map((item) => (
              <li className={item.desktopOnly ? 'hidden sm:block' : undefined} key={item.href}>
                <a className="quiet-link-in inline-block py-1" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}

            <li className="flex">
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>

      <div className="page relative mt-auto pb-8 md:pb-12" data-folio-bottom>
        {/* Each word rises out of its own line, one after the next, while the light comes round. */}
        <p className="max-w-[22ch] text-[clamp(2rem,4.1vw,3.625rem)] leading-[1.1] font-normal tracking-[-0.035em]">
          {site.lede.split(' ').map((word, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span className="lede-word">
                <span style={{ '--w': i } as CSSProperties}>{word}</span>
              </span>
            </Fragment>
          ))}
        </p>
      </div>
    </header>
  )
}
