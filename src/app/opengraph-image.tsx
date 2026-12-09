import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { site } from '@/content/site'

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// A fixed seed keeps the sky identical across requests and builds.
function createStars() {
  let seed = 0x42524f4e
  const next = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }

  return Array.from({ length: 48 }, () => ({
    x: Math.round(next() * size.width),
    y: Math.round(next() * size.height),
    diameter: 1 + Math.floor(next() * 3),
    opacity: 0.2 + next() * 0.45
  }))
}

const stars = createStars()
const lede = site.title.replace(`${site.name} · `, '')

export default async function Image() {
  const [serif, sans, mono] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/fonts/Newsreader-Medium.ttf')),
    readFile(join(process.cwd(), 'src/assets/fonts/Geist-SemiBold.ttf')),
    readFile(join(process.cwd(), 'src/assets/fonts/GeistMono-Regular.ttf'))
  ])

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          position: 'relative',
          background: '#0b0d17',
          color: '#f5f5f7',
          fontFamily: 'Geist',
          fontWeight: 600
        }}
      >
        {stars.map((star, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              position: 'absolute',
              left: star.x,
              top: star.y,
              width: star.diameter,
              height: star.diameter,
              borderRadius: '50%',
              background: '#f5f5f7',
              opacity: star.opacity
            }}
          />
        ))}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            position: 'absolute',
            left: 84,
            top: 218
          }}
        >
          <div
            style={{
              display: 'flex',
              fontFamily: 'Newsreader',
              fontWeight: 500,
              fontSize: 96,
              lineHeight: 1.1,
              letterSpacing: -4
            }}
          >
            {site.name}
          </div>
          <div style={{ display: 'flex', marginTop: 26, fontSize: 32, color: '#bcc0d0', lineHeight: 1.3 }}>{lede}</div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            position: 'absolute',
            left: 84,
            bottom: 72,
            gap: 18
          }}
        >
          <div style={{ width: 32, height: 2, background: 'rgb(255, 220, 180)' }} />
          <div style={{ display: 'flex', fontFamily: 'Geist Mono', fontWeight: 400, fontSize: 22 }}>
            bronsonavila.dev
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Newsreader', data: serif, weight: 500, style: 'normal' },
        { name: 'Geist', data: sans, weight: 600, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 400, style: 'normal' }
      ]
    }
  )
}
