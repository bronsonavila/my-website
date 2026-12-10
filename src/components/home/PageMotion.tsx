'use client'

import { useEffect, useRef, useState } from 'react'
import { site } from '@/content/site'
import { ThemeToggle } from './ThemeToggle'

const NAV = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#experience', id: 'experience', label: 'Experience', desktopOnly: true },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#contact', id: 'contact', label: 'Contact' }
]

const SECTION_IDS = ['about', 'experience', 'projects', 'photographs', 'contact']

// Orchestrates page-wide craft: quiet sticky compass after the hero, reading-progress hairline,
// staggered section entrances (text always visible without JS or under reduced motion),
// project plates that unveil as they scroll in and tip toward the pointer,
// and a grazing hairline light sheen on fine-pointer hover.
export function PageMotion() {
  const progressRef = useRef<HTMLSpanElement>(null)
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')

    // 1. Staggered section reveals for below-the-fold sections only (zero flash above the fold).
    const frames = Array.from(document.querySelectorAll<HTMLElement>('.section-frame'))

    // Plates wait on their own: each is unveiled when it, not its section, comes into view.
    const plates = Array.from(document.querySelectorAll<HTMLElement>('[data-watch]'))
    let revealObserver: IntersectionObserver | null = null
    let plateObserver: IntersectionObserver | null = null

    const clearPending = () => {
      for (const frame of frames) {
        if (frame.dataset.reveal === 'pending') {
          delete frame.dataset.reveal
          frame.dataset.entered = ''
        }
      }
      for (const plate of plates) {
        if (plate.dataset.watch === 'pending') plate.dataset.watch = ''
      }
    }

    if (!reduced.matches && 'IntersectionObserver' in window) {
      const fold = window.innerHeight * 0.94
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            const target = entry.target as HTMLElement
            target.dataset.reveal = 'entered'
            target.dataset.entered = ''
            revealObserver?.unobserve(target)
          }
        },
        { rootMargin: '0px 0px -5% 0px', threshold: 0.04 }
      )

      for (const frame of frames) {
        if (frame.getBoundingClientRect().top < fold) {
          frame.dataset.entered = ''
        } else {
          frame.dataset.reveal = 'pending'
          revealObserver.observe(frame)
        }
      }

      plateObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            const target = entry.target as HTMLElement
            target.dataset.watch = 'in'
            plateObserver?.unobserve(target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.18 }
      )

      // A plate already on screen at load stays as it is, so nothing flashes.
      for (const plate of plates) {
        if (plate.getBoundingClientRect().top >= fold) {
          plate.dataset.watch = 'pending'
          plateObserver.observe(plate)
        }
      }
    }

    // 2. Scroll-linked reading progress filament + sticky compass bar + active section tracking.
    const hero = document.querySelector<HTMLElement>('[data-hero]')
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    let scrollRaf = 0

    const syncScroll = () => {
      scrollRaf = 0
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`
      }

      const heroThreshold = hero ? Math.max(240, hero.offsetHeight * 0.72) : 420
      const past = window.scrollY > heroThreshold
      setScrolledPastHero((prev) => (prev === past ? prev : past))

      if (!past) {
        setActiveId((prev) => (prev === '' ? prev : ''))
        return
      }

      const probe = window.scrollY + window.innerHeight * 0.34
      let current = ''
      for (const section of sections) {
        if (section.offsetTop <= probe) current = section.id
      }
      if (ratio > 0.97) current = 'contact'
      const mapped = NAV.some((item) => item.id === current) ? current : ''
      setActiveId((prev) => (prev === mapped ? prev : mapped))
    }

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(syncScroll)
    }

    syncScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    // 3. Delegated pointer light on fine pointers: a hairline sheen and warm grazing wash along
    //    rows, and the tilt and glare of a project plate or photo print. Only custom properties change.
    const onPointerMove = (event: PointerEvent) => {
      if (reduced.matches || !fine.matches) return
      const target = event.target as Element | null
      const row = target?.closest<HTMLElement>('.sheen-row')
      if (row) {
        const rect = row.getBoundingClientRect()
        row.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`)
        row.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`)
      }
      const plate = target?.closest<HTMLElement>('.plate, .photo-print')
      if (!plate) return
      const rect = plate.getBoundingClientRect()
      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / Math.max(1, rect.width)))
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / Math.max(1, rect.height)))
      plate.style.setProperty('--px', (x * 2 - 1).toFixed(3))
      plate.style.setProperty('--py', (y * 2 - 1).toFixed(3))
      plate.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      plate.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
    }

    const onReducedChange = () => {
      if (reduced.matches) clearPending()
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    reduced.addEventListener('change', onReducedChange)

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
      revealObserver?.disconnect()
      plateObserver?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('pointermove', onPointerMove)
      reduced.removeEventListener('change', onReducedChange)
    }
  }, [])

  return (
    <div aria-hidden={!scrolledPastHero} className="scroll-chrome" data-visible={scrolledPastHero ? '' : undefined}>
      <span aria-hidden="true" className="scroll-rail">
        <span className="scroll-rail-fill" ref={progressRef} />
      </span>

      <div className="page flex items-baseline justify-between gap-4 py-3 text-[0.8125rem] sm:text-[0.875rem]">
        <a
          className="text-foreground font-medium tracking-[-0.01em]"
          href="#top"
          tabIndex={scrolledPastHero ? undefined : -1}
        >
          {site.name}
        </a>

        <nav aria-label="Sticky section navigation">
          <ul className="text-muted-foreground flex gap-x-5 sm:gap-x-7">
            {NAV.map((item) => {
              const isActive = activeId === item.id

              return (
                <li className={item.desktopOnly ? 'hidden sm:block' : undefined} key={item.href}>
                  <a
                    className="sticky-nav-link quiet-link-in inline-block py-0.5"
                    data-active={isActive ? '' : undefined}
                    href={item.href}
                    tabIndex={scrolledPastHero ? undefined : -1}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}

            <li className="flex">
              <ThemeToggle tabIndex={scrolledPastHero ? undefined : -1} />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}
