import type { CSSProperties } from 'react'

const NAVY = '#0f172a'
const TEAL = '#0d9488'
const MINT = '#2dd4bf'
const SLATE = '#e2e8f0'
const INK = '#2b2823'

const after = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

// The answer, as lines of text: [x, y, width].
const ANSWER = [
  [96, 244, 452],
  [96, 272, 476],
  [96, 300, 268],
  [96, 346, 464],
  [96, 374, 430],
  [96, 402, 196]
]

// The cited page, as lines of text: [x, y, width, quoted?].
const PAGE: [number, number, number, boolean?][] = [
  [836, 306, 548],
  [836, 334, 524],
  [836, 362, 548],
  [836, 390, 402],
  [836, 444, 548],
  [836, 472, 124],
  [972, 472, 412, true],
  [836, 500, 548, true],
  [836, 528, 314, true],
  [1162, 528, 168],
  [836, 582, 548],
  [836, 610, 512],
  [836, 638, 548],
  [836, 666, 286],
  [836, 766, 548],
  [836, 794, 530],
  [836, 822, 548],
  [836, 850, 548],
  [836, 878, 470],
  [836, 906, 548],
  [836, 934, 520]
]

// The marker over the quoted passage, one stroke per line: [x, y, width].
const MARKS = [
  [966, 464, 424],
  [830, 492, 560],
  [830, 520, 326]
]

// A drawn plate of MyHui AI's one idea: an answer cites its source, and the source opens on the
// page with the quote marked. Text is drawn as bars, so nothing on it is invented. When the plate
// scrolls into view the answer writes itself, the citation lands, and the marker crosses the quote.
export function MyHuiPlate() {
  return (
    <svg
      aria-label="MyHui AI: an answer with a numbered citation, beside the source page with the quoted passage highlighted."
      className="plate-art"
      preserveAspectRatio="xMidYMin slice"
      role="img"
      viewBox="0 0 1600 960"
    >
      <rect fill={NAVY} height="960" width="1600" />
      <rect fill="#0a101f" height="896" width="980" x="620" y="64" />

      {/* App bar */}
      <circle cx="50" cy="32" fill={TEAL} r="15" />
      <circle cx="50" cy="29.4" fill={NAVY} r="6.2" />
      <text fill="#f8fafc" fontSize="21" fontWeight="600" letterSpacing="-0.2" x="76" y="39.5">
        MyHui AI
      </text>
      <rect fill={SLATE} height="12" opacity="0.28" rx="6" width="84" x="1404" y="26" />
      <circle cx="1548" cy="32" fill={SLATE} opacity="0.16" r="15" />
      <rect fill={SLATE} height="1" opacity="0.1" width="1600" y="63.5" />
      <rect fill={SLATE} height="896" opacity="0.1" width="1" x="619.5" y="64" />

      {/* Question */}
      <rect fill={SLATE} height="84" opacity="0.08" rx="20" width="322" x="250" y="108" />
      <rect fill={SLATE} height="12" opacity="0.6" rx="6" width="270" x="276" y="134" />
      <rect fill={SLATE} height="12" opacity="0.6" rx="6" width="170" x="276" y="158" />

      {/* Answer */}
      <circle cx="60" cy="250" fill={TEAL} r="13" />
      <circle cx="60" cy="247.8" fill={NAVY} r="5.4" />
      {ANSWER.map(([x, y, width], i) => (
        <rect
          className="mh-wipe"
          fill={SLATE}
          height="12"
          key={y}
          opacity="0.62"
          rx="6"
          style={after(500 + i * 110)}
          width={width}
          x={x}
          y={y}
        />
      ))}
      <g className="mh-pop mh-cite" style={after(950)}>
        <rect fill={TEAL} height="26" opacity="0.3" rx="8" width="30" x="376" y="293" />
        <text fill="#5eead4" fontSize="15" fontWeight="600" textAnchor="middle" x="391" y="311.5">
          1
        </text>
      </g>

      {/* Source */}
      <g className="mh-rise mh-cite" style={after(1450)}>
        <rect fill={TEAL} height="88" opacity="0.1" rx="14" width="476" x="96" y="452" />
        <rect
          fill="none"
          height="86.5"
          rx="13.25"
          stroke={MINT}
          strokeOpacity="0.5"
          strokeWidth="1.5"
          width="474.5"
          x="96.75"
          y="452.75"
        />
        <rect fill={TEAL} height="26" opacity="0.3" rx="8" width="30" x="118" y="483" />
        <text fill="#5eead4" fontSize="15" fontWeight="600" textAnchor="middle" x="133" y="501.5">
          1
        </text>
        <rect fill={SLATE} height="12" opacity="0.75" rx="6" width="236" x="170" y="478" />
        <rect fill={SLATE} height="10" opacity="0.35" rx="5" width="128" x="170" y="502" />
        <path
          d="M536 487l9 9-9 9"
          fill="none"
          stroke="#5eead4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </g>

      {/* Ask field */}
      <rect
        fill={SLATE}
        fillOpacity="0.04"
        height="54.5"
        rx="27.25"
        stroke={SLATE}
        strokeOpacity="0.14"
        strokeWidth="1.5"
        width="522.5"
        x="48.75"
        y="864.75"
      />
      <rect fill={SLATE} height="12" opacity="0.22" rx="6" width="170" x="78" y="886" />
      <circle cx="540" cy="892" fill={TEAL} r="17" />
      <path
        d="M540 900v-15m-6 6l6-6 6 6"
        fill="none"
        stroke="#f8fafc"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />

      {/* Document bar */}
      <rect fill={SLATE} height="12" opacity="0.5" rx="6" width="220" x="652" y="84" />
      <rect fill={SLATE} height="16" opacity="0.14" rx="8" width="80" x="1070" y="82" />
      <rect fill={SLATE} height="16" opacity="0.2" rx="4" width="16" x="1504" y="82" />
      <rect fill={SLATE} height="16" opacity="0.2" rx="4" width="16" x="1536" y="82" />
      <rect fill={SLATE} height="1" opacity="0.1" width="980" x="620" y="115.5" />

      {/* The cited page */}
      <rect fill="#000" height="820" opacity="0.35" width="700" x="768" y="160" />
      <rect fill="#ebe6da" height="830" rx="2" width="700" x="760" y="150" />
      <rect fill={INK} height="20" opacity="0.82" rx="3" width="310" x="836" y="216" />
      <rect fill={INK} height="10" opacity="0.36" rx="5" width="176" x="836" y="252" />
      <rect fill={INK} height="14" opacity="0.7" rx="3" width="226" x="836" y="724" />
      {MARKS.map(([x, y, width], i) => (
        <rect
          className="mh-wipe mh-mark"
          fill="#14b8a6"
          height="26"
          key={y}
          opacity="0.32"
          rx="3"
          style={after(2300 + i * 240)}
          width={width}
          x={x}
          y={y}
        />
      ))}
      {PAGE.map(([x, y, width, quoted]) => (
        <rect
          fill={INK}
          height="10"
          key={`${x}-${y}`}
          opacity={quoted ? 0.55 : 0.26}
          rx="5"
          width={width}
          x={x}
          y={y}
        />
      ))}

      {/* From the citation to the passage */}
      <path
        className="mh-draw mh-link"
        d="M572 496C680 496 716 505 824 505"
        fill="none"
        pathLength="1"
        stroke={MINT}
        strokeOpacity="0.75"
        strokeWidth="1.5"
        style={after(1850)}
      />
      <circle className="mh-pop mh-link" cx="826" cy="505" fill={MINT} r="3.5" style={after(2350)} />
    </svg>
  )
}
