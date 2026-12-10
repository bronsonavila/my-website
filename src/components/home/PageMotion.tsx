'use client'

import { useEffect } from 'react'

// A single observer decorates the server-rendered sections. Text is always visible;
// unsupported browsers and reduced motion simply keep the original static layout.
export function PageMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-entered', '')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    document.querySelectorAll('.section-frame').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return null
}
