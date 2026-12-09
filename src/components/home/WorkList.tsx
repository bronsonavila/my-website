'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'
import { PointerEvent, useCallback, useEffect, useRef, useState } from 'react'

export type WorkItem = {
  external: boolean
  href: string
  hook: string
  image?: { src: string; width: number; height: number }
  linkLabel: string
  name: string
  slug: string
  tech: string[]
}

const PREVIEW_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

// An index of projects. On desktop a small screenshot trails the pointer over the hovered row.
export function WorkList({ items }: { items: WorkItem[] }) {
  const [active, setActive] = useState<number | null>(null)
  const [armed, setArmed] = useState(false)
  const [enabled, setEnabled] = useState(false)

  const previewRef = useRef<HTMLDivElement | null>(null)
  const target = useRef({ x: 0, y: 0 })
  const position = useRef({ x: 0, y: 0 })
  const frame = useRef<number | null>(null)

  useEffect(() => {
    const query = window.matchMedia(PREVIEW_QUERY)
    const update = () => setEnabled(query.matches)

    update()
    query.addEventListener('change', update)

    return () => {
      query.removeEventListener('change', update)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
    }
  }, [])

  const step = useCallback(() => {
    const p = position.current
    const t = target.current

    p.x += (t.x - p.x) * 0.16
    p.y += (t.y - p.y) * 0.16

    if (previewRef.current) previewRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`

    frame.current = Math.abs(t.x - p.x) > 0.2 || Math.abs(t.y - p.y) > 0.2 ? window.requestAnimationFrame(step) : null
  }, [])

  const handlePointerMove = (event: PointerEvent) => {
    if (!enabled) return

    target.current = { x: event.clientX, y: event.clientY }

    if (frame.current === null) frame.current = window.requestAnimationFrame(step)
  }

  const handlePointerEnter = (event: PointerEvent) => {
    if (!enabled) return

    setArmed(true)

    // Start at the pointer so the preview does not sweep in from the corner.
    target.current = { x: event.clientX, y: event.clientY }
    position.current = { ...target.current }

    if (previewRef.current) {
      previewRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
    }
  }

  return (
    <>
      <ul
        className="work-list border-b [&>li:first-child>a]:border-t-0"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={() => setActive(null)}
        onPointerMove={handlePointerMove}
      >
        {items.map((item, index) => {
          const content = (
            <>
              <span className="label hidden pt-[0.9em] tabular-nums md:col-span-1 md:block">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="block font-serif text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.95] tracking-[-0.02em] transition-transform duration-700 ease-[var(--ease-quiet)] group-hover:translate-x-2 motion-reduce:transition-none md:col-span-6">
                {item.name}
              </span>

              <span className="mt-4 block md:col-span-4 md:mt-0 md:pt-[0.55em]">
                <span className="text-muted-foreground block text-[0.9375rem] leading-[1.65]">{item.hook}</span>

                <span className="text-faint mt-3 block font-mono text-[0.6875rem] leading-5 tracking-[0.04em]">
                  {item.tech.slice(0, 4).join('  ·  ')}
                </span>
              </span>

              <span className="text-faint group-hover:text-foreground mt-4 flex items-start gap-2 text-[0.8125rem] transition-colors duration-500 md:col-span-1 md:mt-0 md:justify-end md:pt-[0.75em]">
                <span className="md:sr-only">{item.linkLabel}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-500 ease-[var(--ease-quiet)] group-hover:translate-x-1 group-hover:-translate-y-0.5"
                >
                  {item.external ? '↗' : '→'}
                </span>
              </span>
            </>
          )

          const className = 'group grid-12 reveal border-t py-9 transition-opacity duration-500 md:py-12'

          return (
            <li key={item.slug} onPointerEnter={() => enabled && setActive(index)}>
              {item.external ? (
                <a className={className} href={item.href}>
                  {content}
                </a>
              ) : (
                <Link className={className} href={item.href}>
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>

      {enabled && armed && (
        <div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-30" ref={previewRef}>
          <div
            className={cn(
              'relative ml-8 aspect-[3/2] w-[19rem] -translate-y-1/2 overflow-hidden rounded-[2px] bg-[var(--muted)] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] transition-[opacity,clip-path] duration-500 ease-[var(--ease-quiet)]',
              active === null ? 'opacity-0 [clip-path:inset(12%_12%_12%_12%)]' : 'opacity-100 [clip-path:inset(0)]'
            )}
          >
            {items.map((item, index) =>
              item.image ? (
                // Exported WebP files are already sized for this slot.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt=""
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-700 ease-[var(--ease-quiet)]',
                    active === index ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0'
                  )}
                  decoding="async"
                  height={item.image.height}
                  key={item.slug}
                  src={item.image.src}
                  width={item.image.width}
                />
              ) : null
            )}
          </div>
        </div>
      )}
    </>
  )
}
