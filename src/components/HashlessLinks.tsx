'use client'

import { useEffect } from 'react'

// In-page links scroll with JavaScript, so the address never gets a # part.
export function HashlessLinks() {
  useEffect(() => {
    function scrollToTarget(id: string) {
      const target = document.getElementById(id)

      if (!target) {
        if (id === 'top') window.scrollTo({ top: 0 })

        return
      }

      target.scrollIntoView()

      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')

      target.focus({ preventScroll: true })
    }

    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const link = (event.target as Element | null)?.closest?.('a[href^="#"]')

      if (!link) return

      event.preventDefault()
      scrollToTarget(link.getAttribute('href')!.slice(1))
    }

    // An old address with a # part still opens at that place, then the # is dropped.
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1))

      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
      requestAnimationFrame(() => scrollToTarget(id))
    }

    document.addEventListener('click', handleClick)

    return () => document.removeEventListener('click', handleClick)
  }, [])

  return null
}
