'use client'

import { cn } from '@/lib/utils'
import { useEffect, useRef, useState, type FormEvent } from 'react'

type Field = 'email' | 'message' | 'name'
type Phase = 'error' | 'idle' | 'sending' | 'sent'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// The same endpoint the bronsonavila.com form uses. It allows this site's origin and localhost.
const CONTACT_ENDPOINT = 'https://www.bronsonavila.com/api/contact'

// Same limits and wording as the bronsonavila.com endpoint, so the two never disagree.
function validate(values: Record<Field, string>): { field: Field; message: string } | null {
  if (!values.name || values.name.length > 80) return { field: 'name', message: 'Please enter your name.' }

  if (!values.email || values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) {
    return { field: 'email', message: 'Please enter a valid email address.' }
  }

  if (!values.message || values.message.length > 4000) return { field: 'message', message: 'Please enter a message.' }

  return null
}

export function ContactForm() {
  const startedAt = useRef(0)
  const [invalid, setInvalid] = useState<Partial<Record<Field, true>>>({})
  const [phase, setPhase] = useState<Phase>('idle')
  const [status, setStatus] = useState('')

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  function clearInvalid(field: Field) {
    if (!invalid[field]) return

    setInvalid((current) => ({ ...current, [field]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (phase === 'sending' || phase === 'sent') return

    const form = event.currentTarget
    const data = new FormData(form)
    const values = {
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
      name: String(data.get('name') ?? '').trim()
    }

    const problem = validate(values)

    if (problem) {
      const missing: Partial<Record<Field, true>> = {}

      for (const field of ['name', 'email', 'message'] as const) {
        if (!values[field]) missing[field] = true
      }

      setInvalid({ ...missing, [problem.field]: true })
      setPhase('error')
      setStatus(Object.keys(missing).length > 1 ? 'Please complete the required fields.' : problem.message)
      form.querySelector<HTMLElement>(`[name="${problem.field}"]`)?.focus()

      return
    }

    setInvalid({})
    setPhase('sending')
    setStatus('')

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        body: JSON.stringify({ ...values, startedAt: String(startedAt.current) }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST'
      })

      const result = (await response.json().catch(() => null)) as { error?: string; ok?: boolean } | null

      if (response.ok && result?.ok) {
        form.reset()
        setPhase('sent')
        setStatus('Thank you. Your message is sent, and I will reply soon.')

        return
      }

      setPhase('error')
      setStatus(result?.error || 'Something went wrong. Please try again.')
    } catch {
      setPhase('error')
      setStatus('Something went wrong. Please try again.')
    }
  }

  const locked = phase === 'sending' || phase === 'sent'

  return (
    <form autoComplete="off" className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <label className="contact-field" data-invalid={invalid.name}>
          <span className="label">Name</span>
          <input
            aria-invalid={invalid.name}
            autoComplete="off"
            className="contact-input"
            data-1p-ignore
            data-bwignore
            data-form-type="other"
            data-lpignore="true"
            disabled={locked}
            maxLength={80}
            name="name"
            onInput={() => clearInvalid('name')}
            required
            type="text"
          />
        </label>

        <label className="contact-field" data-invalid={invalid.email}>
          <span className="label">Email</span>
          <input
            aria-invalid={invalid.email}
            autoComplete="off"
            className="contact-input"
            data-1p-ignore
            data-bwignore
            data-form-type="other"
            data-lpignore="true"
            disabled={locked}
            inputMode="email"
            maxLength={254}
            name="email"
            onInput={() => clearInvalid('email')}
            required
            spellCheck={false}
            type="email"
          />
        </label>

        <label className="contact-field sm:col-span-2" data-invalid={invalid.message}>
          <span className="label">Message</span>
          <textarea
            aria-invalid={invalid.message}
            autoComplete="off"
            className="contact-input contact-textarea"
            data-1p-ignore
            data-bwignore
            data-form-type="other"
            data-lpignore="true"
            disabled={locked}
            maxLength={4000}
            name="message"
            onInput={() => clearInvalid('message')}
            required
            rows={4}
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:items-center">
        <button className="contact-send group" data-phase={phase} disabled={locked} type="submit">
          <span className="min-w-[11ch] text-left">
            {phase === 'sending' ? 'Sending…' : phase === 'sent' ? 'Message sent' : 'Send message'}
          </span>
          <span aria-hidden="true" className="contact-send-mark">
            {phase === 'sent' ? '✓' : '→'}
          </span>
        </button>

        {/* Space is held for one line, so the status never moves anything below it. */}
        <p
          aria-live="polite"
          className={cn(
            'min-h-5 text-[0.8125rem] leading-5',
            phase === 'error' ? 'contact-status-error' : 'text-muted-foreground'
          )}
          role="status"
        >
          {status}
        </p>
      </div>
    </form>
  )
}
