import { Folio } from './Folio'
import { site } from '@/content/site'
import type { CSSProperties } from 'react'

const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' }
]

const order = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  return (
    <header className="relative isolate flex h-[min(90svh,54rem)] min-h-[38rem] flex-col">
      <Folio className="folio pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <div className="page relative flex items-baseline justify-between gap-4 pt-6 text-[0.8125rem] sm:text-[0.875rem] md:pt-8">
        <h1 className="rise font-medium" style={order(0)}>
          {site.name}
        </h1>

        <nav aria-label="Sections" className="rise" style={order(1)}>
          <ul className="text-muted-foreground flex gap-x-5 sm:gap-x-6">
            {NAV.map((item) => (
              <li key={item.href}>
                <a className="quiet-link-in inline-block py-1" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="page relative mt-auto flex items-end justify-between gap-8 pb-9 md:pb-12">
        <p
          className="rise max-w-[23ch] text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] font-normal tracking-[-0.035em]"
          style={order(2)}
        >
          {site.lede}
        </p>
        <a className="quiet-link-in text-muted-foreground hidden shrink-0 py-2 text-sm md:block" href="#about">
          Explore{' '}
          <span aria-hidden="true" className="ml-5">
            ↓
          </span>
        </a>
      </div>
    </header>
  )
}
