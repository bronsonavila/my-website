'use client'

import { useEffect, useRef, useState } from 'react'

type Status = 'idle' | 'copied' | 'selected'

const LABELS: Record<Status, string> = {
  idle: 'Copy email',
  copied: 'Copied',
  selected: 'Selected'
}

const ANNOUNCEMENTS: Record<Status, string> = {
  idle: '',
  copied: 'Email address copied to the clipboard.',
  selected: 'Could not copy. The email address is selected, so you can copy it with your keyboard.'
}

type CopyEmailButtonProps = {
  email: string
  targetId: string // id of the element that shows the address; selected when the clipboard is unavailable
}

export function CopyEmailButton({ email, targetId }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<Status>('idle')
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pulseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
      if (pulseTimer.current) clearTimeout(pulseTimer.current)
    }
  }, [])

  async function handleClick() {
    let next: Status = 'copied'
    const target = document.getElementById(targetId)

    try {
      // Throws when the Clipboard API is missing (insecure context) or permission is denied.
      await navigator.clipboard.writeText(email)
    } catch {
      if (target) window.getSelection()?.selectAllChildren(target)

      next = 'selected'
    }

    setStatus(next)

    if (target) {
      target.dataset.copied = ''
      if (pulseTimer.current) clearTimeout(pulseTimer.current)
      pulseTimer.current = setTimeout(() => {
        delete target.dataset.copied
      }, 950)
    }

    if (resetTimer.current) clearTimeout(resetTimer.current)

    resetTimer.current = setTimeout(() => setStatus('idle'), 3200)
  }

  return (
    <>
      <button
        className="copy-email-btn inline-flex items-center gap-2 rounded-full border border-transparent px-2.5 py-1 text-left font-mono text-[0.75rem] tracking-[0.06em] whitespace-nowrap"
        data-status={status}
        onClick={handleClick}
        type="button"
      >
        <span aria-hidden="true" className="copy-email-mark">
          <svg className="block h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 16 16">
            {status === 'copied' ? (
              <path d="m3 8 3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <>
                <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
                <path d="M10.5 3.5V3A1.5 1.5 0 0 0 9 1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5" />
              </>
            )}
          </svg>
        </span>
        <span className="min-w-[10ch]">{LABELS[status]}</span>
      </button>

      <span aria-live="polite" className="sr-only" role="status">
        {ANNOUNCEMENTS[status]}
      </span>
    </>
  )
}
