import { Swell } from './Swell'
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
    <header className="relative flex h-[100svh] min-h-[34rem] flex-col">
      <Swell className="swell absolute inset-0 h-full w-full" />

      {/* Darkens the near water so the line below reads cleanly. */}
      <div
        aria-hidden="true"
        className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t to-transparent"
      />

      <div className="page relative flex items-baseline justify-between gap-6 pt-6 text-[0.875rem] md:pt-8">
        <h1 className="rise font-medium" style={order(0)}>
          {site.name}
        </h1>

        <nav aria-label="Sections" className="rise" style={order(1)}>
          <ul className="text-muted-foreground flex gap-x-6">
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

      <div className="page relative mt-auto pb-10 md:pb-14">
        <p
          className="rise max-w-[20ch] text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1] font-normal tracking-[-0.025em]"
          style={order(2)}
        >
          {site.lede}
        </p>
      </div>
    </header>
  )
}
