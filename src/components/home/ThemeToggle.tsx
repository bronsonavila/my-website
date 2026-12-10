'use client'

import { useEffect, useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

const DARK_QUERY = '(prefers-color-scheme: dark)'
const STORAGE_KEY = 'theme'

// The theme on screen: the visitor's saved choice if there is one, otherwise the system's.
function showing(): Theme {
  const chosen = document.documentElement.dataset.theme
  if (chosen === 'light' || chosen === 'dark') return chosen

  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

function subscribe(notify: () => void) {
  const media = window.matchMedia(DARK_QUERY)
  const observer = new MutationObserver(notify)

  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  media.addEventListener('change', notify)

  return () => {
    observer.disconnect()
    media.removeEventListener('change', notify)
  }
}

// The server cannot know the theme, so it renders the light label; the icon is chosen in CSS.
const onServer = (): Theme => 'light'

function flip() {
  const next: Theme = showing() === 'dark' ? 'light' : 'dark'
  const apply = () => {
    document.documentElement.dataset.theme = next
  }

  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }

  // Cross-fade the page where the browser can; otherwise the change is immediate.
  if (
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    try {
      document.startViewTransition(apply)
      return
    } catch {
      // Fall through to the plain change.
    }
  }

  apply()
}

export function ThemeToggle({ tabIndex }: { tabIndex?: number }) {
  const theme = useSyncExternalStore(subscribe, showing, onServer)

  // Browser chrome follows the top of the page in whichever theme is showing.
  useEffect(() => {
    const stage = getComputedStyle(document.documentElement).getPropertyValue('--hero-stage').trim()
    if (!stage) return
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = stage
    })
  }, [theme])

  return (
    <button
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="theme-toggle"
      onClick={flip}
      tabIndex={tabIndex}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="theme-toggle-moon"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
      </svg>

      <svg
        aria-hidden="true"
        className="theme-toggle-sun"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  )
}
