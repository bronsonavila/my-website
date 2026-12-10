import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { site } from '@/content/site'

// Static export: this file is written once at build time.
export const dynamic = 'force-static'

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// A fixed shaded-daylight palette for previews, independent of the viewer's scheme.
const SAND = '#e0dad0'
const INK = '#27393d'
const MUTED = '#435558'
const REEF = '#265f5d'

// The hero's folio seen square on: 28 leaves, loose in the middle and packed at both ends,
// brighter toward the side the light comes from.
const LEAVES = 28
const OPENING = (72 * Math.PI) / 180

const leaves = Array.from({ length: LEAVES }, (_, index) => {
  const v = (2 * (index + 0.37)) / LEAVES - 1
  const spread = Math.sign(v) * (0.94 * (1 - (1 - Math.abs(v)) ** 4.2) + 0.06 * Math.abs(v))

  return {
    left: Math.round(928 + (188 * Math.sin(OPENING * spread)) / Math.sin(OPENING)),
    opacity: 0.85 - 0.55 * (index / (LEAVES - 1))
  }
})

export default async function Image() {
  const [sans, mono] = await Promise.all([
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
          background: SAND,
          color: INK,
          fontFamily: 'Geist',
          fontWeight: 600
        }}
      >
        {leaves.map((leaf, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              position: 'absolute',
              left: leaf.left,
              top: 84,
              width: 2,
              height: 280,
              background: INK,
              opacity: leaf.opacity
            }}
          />
        ))}
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            left: 84,
            top: 80,
            fontFamily: 'Geist Mono',
            fontWeight: 400,
            fontSize: 22,
            letterSpacing: 2,
            color: REEF
          }}
        >
          bronsonavila.dev
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', position: 'absolute', left: 84, bottom: 80 }}>
          <div style={{ display: 'flex', fontSize: 88, lineHeight: 1.1, letterSpacing: -3.5 }}>{site.name}</div>
          <div style={{ display: 'flex', marginTop: 20, fontSize: 30, lineHeight: 1.3, color: MUTED }}>{site.lede}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Geist', data: sans, weight: 600, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 400, style: 'normal' }
      ]
    }
  )
}
