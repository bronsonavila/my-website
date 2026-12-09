import { LocalTime } from './LocalTime'
import { site } from '@/content/site'
import type { CSSProperties } from 'react'

const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#photographs', label: 'Photographs' },
  { href: '#contact', label: 'Contact' }
]

const order = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  // 'Bronson Avila · Software Engineer' → 'Software Engineer'
  const role = site.title.replace(`${site.name} · `, '')
  const [first, ...rest] = site.name.split(' ')
  // The first sentence of the lede is set brighter than the rest.
  const [opening, ...remainder] = site.lede.split(/(?<=\.)\s+/)

  return (
    <header className="page">
      <div className="text-muted-foreground flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-6 text-[0.8125rem] md:pt-8">
        <p className="rise" style={order(0)}>
          {role}, former attorney
        </p>

        <p className="rise hidden sm:block" style={order(1)}>
          Honolulu <span className="text-faint px-1">/</span> <LocalTime />
        </p>

        <nav aria-label="Sections" className="rise" style={order(2)}>
          <ul className="flex gap-x-5 md:gap-x-7">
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

      <h1 className="grid-12 pt-[16vh] font-serif text-[clamp(5.5rem,13.5vw,12.5rem)] leading-[0.86] font-normal tracking-[-0.03em] md:pt-[18vh]">
        <span className="rise-mask md:col-span-12">
          <span className="rise-line" style={order(0)}>
            {first}
          </span>
        </span>

        <span className="rise-mask md:col-span-8 md:col-start-5">
          <span className="rise-line italic" style={order(1)}>
            {rest.join(' ')}
          </span>
        </span>
      </h1>

      <div className="grid-12 mt-16 gap-y-10 md:mt-24">
        <p
          className="rise text-muted-foreground font-serif text-[clamp(1.5rem,2.35vw,2.25rem)] leading-[1.22] tracking-[-0.005em] md:col-span-7 md:col-start-5"
          style={order(3)}
        >
          <span className="text-foreground">{opening}</span> {remainder.join(' ')}
        </p>
        <dl className="text-[0.8125rem] leading-6 md:col-span-3 md:col-start-1 md:row-start-1">
          <div className="rise" style={order(4)}>
            <dt className="label">Based in</dt>
            <dd className="text-muted-foreground">Honolulu, Hawaii</dd>
          </div>

          <div className="rise mt-5" style={order(5)}>
            <dt className="label">Resume</dt>
            <dd>
              <a className="quiet-link text-muted-foreground" href={site.resumeHref}>
                Download (PDF)
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </header>
  )
}
