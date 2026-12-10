// Contact form endpoint. Same logic as the bronsonavila.com form (bronson-avila-com/api/contact.ts):
// origin check, Upstash rate limits, a "submitted too fast" check, field validation, then Gmail SMTP.
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'no-store' }

function reply(status: number, body: { ok: boolean; error?: string }) {
  return Response.json(body, { headers: NO_STORE, status })
}

function isLocalDevOrigin(origin: string | null): boolean {
  if (!origin) return false

  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function asTrimmedString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function hasNewlines(value: string): boolean {
  return value.includes('\n') || value.includes('\r')
}

function isValidEmail(value: string): boolean {
  // Pragmatic validation: enough to catch obvious bad input without rejecting valid addresses.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function parseAllowedOrigins(raw: string | undefined): string[] {
  if (!raw) return []

  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function isAllowedOrigin(origin: string | null, allowed: string[]): boolean {
  if (!allowed.length) return true
  if (!origin) return false

  try {
    const url = new URL(origin)

    return allowed.some((a) => {
      try {
        return new URL(a).origin === url.origin
      } catch {
        return false
      }
    })
  } catch {
    return false
  }
}

function getRedisRestCredentials(): { token: string; url: string } | null {
  const candidates: Array<[string, string]> = [
    ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'], // Upstash standard
    ['KV_REST_API_URL', 'KV_REST_API_TOKEN'], // Vercel KV (Upstash)
    ['STORAGE_KV_REST_API_URL', 'STORAGE_KV_REST_API_TOKEN'] // Vercel Storage integration default prefix
  ]

  for (const [urlKey, tokenKey] of candidates) {
    const url = process.env[urlKey]
    const token = process.env[tokenKey]

    if (url && token) return { token, url }
  }

  return null
}

function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  if (forwarded) return forwarded

  return headers.get('x-real-ip')?.trim() || 'unknown'
}

async function parseBody(request: Request): Promise<Record<string, unknown>> {
  const raw = await request.text().catch(() => '')
  const trimmed = raw.trim()

  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown

      return isRecord(parsed) ? parsed : {}
    } catch {
      return {}
    }
  }

  return Object.fromEntries(new URLSearchParams(trimmed).entries())
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const allowedOrigins = parseAllowedOrigins(process.env.CONTACT_ALLOWED_ORIGINS)

  if (!isAllowedOrigin(origin, allowedOrigins) && !isLocalDevOrigin(origin)) {
    return reply(403, { error: 'Forbidden.', ok: false })
  }

  // Rate limit per client IP. A shared store keeps limits across serverless instances.
  // Enabled when Upstash credentials are present (Upstash and Vercel KV env var names both work).
  const redisCreds = getRedisRestCredentials()

  if (redisCreds) {
    const redis = new Redis(redisCreds)
    const identifier = `contact:${getClientIp(request.headers)}`

    const perMinute = new Ratelimit({
      analytics: false,
      limiter: Ratelimit.slidingWindow(2, '60 s'),
      prefix: 'contact:minute',
      redis
    })

    const perHour = new Ratelimit({
      analytics: false,
      limiter: Ratelimit.slidingWindow(10, '1 h'),
      prefix: 'contact:hour',
      redis
    })

    if (!(await perMinute.limit(identifier)).success || !(await perHour.limit(identifier)).success) {
      return reply(429, { error: 'Too many messages. Please try again later.', ok: false })
    }
  }

  const body = await parseBody(request)

  const name = asTrimmedString(body.f_a7x ?? body.name ?? body.contact_name ?? body.contactName)
  const email = asTrimmedString(body.f_b3y ?? body.email ?? body.contact_email ?? body.contactEmail)
  const phone = asTrimmedString(body.f_d2p ?? body.phone ?? body.contact_phone ?? body.contactPhone)
  const message = asTrimmedString(body.f_c9z ?? body.message ?? body.contact_message ?? body.contactMessage)
  const startedAtRaw = asTrimmedString(body.f_ts ?? body.startedAt)

  // A form sent less than 2 seconds after it loaded is a bot: report success, send nothing.
  if (startedAtRaw) {
    const startedAt = Number.parseInt(startedAtRaw, 10)

    if (Number.isFinite(startedAt)) {
      const delta = Date.now() - startedAt

      if (delta >= 0 && delta < 2000) return reply(200, { ok: true })
    }
  }

  if (!name || name.length > 80) return reply(400, { error: 'Please enter your name.', ok: false })

  if (!email || email.length > 254 || !isValidEmail(email)) {
    return reply(400, { error: 'Please enter a valid email address.', ok: false })
  }

  if (!message || message.length > 4000) return reply(400, { error: 'Please enter a message.', ok: false })

  if (phone.length > 60) return reply(400, { error: 'Please enter a valid phone number.', ok: false })

  // Prevent header injection via newline characters.
  if (hasNewlines(name) || hasNewlines(email)) return reply(400, { error: 'Invalid input.', ok: false })

  const smtpHost = process.env.SMTP_HOST ?? 'smtp.gmail.com'
  const parsedPort = Number.parseInt(process.env.SMTP_PORT ?? '465', 10)
  const smtpPort = Number.isFinite(parsedPort) ? parsedPort : 465
  const smtpUser = process.env.SMTP_USER ?? ''
  const smtpPass = process.env.SMTP_PASS ?? ''

  if (!smtpUser || !smtpPass) return reply(500, { error: 'Server is not configured.', ok: false })

  const to = (process.env.CONTACT_TO ?? smtpUser).trim()
  const fromName = (process.env.CONTACT_FROM_NAME ?? 'Bronson Avila | Website contact form').trim()

  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? 'website'
  const safeHost = host.replace(/[\r\n]/g, '').slice(0, 200)
  const subject = `Message from ${name} via ${safeHost}`.slice(0, 200)

  const transporter = nodemailer.createTransport({
    auth: { pass: smtpPass, user: smtpUser },
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465
  })

  try {
    await transporter.sendMail({
      from: { address: smtpUser, name: fromName },
      replyTo: email,
      subject,
      text: [`Name: ${name}`, `Email: ${email}`, ...(phone ? [`Phone: ${phone}`] : []), '', message].join('\n'),
      to
    })

    return reply(200, { ok: true })
  } catch (error) {
    console.error('Contact form sendMail error:', error)

    return reply(500, { error: 'Message could not be sent.', ok: false })
  }
}
