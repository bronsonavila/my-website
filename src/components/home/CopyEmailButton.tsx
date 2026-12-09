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

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    }
  }, [])

  async function handleClick() {
    let next: Status = 'copied'

    try {
      // Throws when the Clipboard API is missing (insecure context) or permission is denied.
      await navigator.clipboard.writeText(email)
    } catch {
      const target = document.getElementById(targetId)

      if (target) window.getSelection()?.selectAllChildren(target)

      next = 'selected'
    }

    setStatus(next)

    if (resetTimer.current) clearTimeout(resetTimer.current)

    resetTimer.current = setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <>
      <button
        className="border-border hover:bg-accent min-w-28 rounded-md border px-3 py-1.5 font-mono text-xs tracking-wide"
        onClick={handleClick}
        type="button"
      >
        {LABELS[status]}
      </button>

      <span aria-live="polite" className="sr-only" role="status">
        {ANNOUNCEMENTS[status]}
      </span>
    </>
  )
}
