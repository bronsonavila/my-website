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
        className="text-faint hover:text-foreground min-w-[6.5rem] py-1 text-left text-[0.8125rem] transition-colors duration-300"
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
