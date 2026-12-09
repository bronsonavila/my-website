const STAGES = [
  {
    number: '01',
    title: 'Organization adds a document',
    detail: 'Kept separate for each organization',
    y: 26,
    highlight: false
  },
  {
    number: '02',
    title: 'Layout-aware extraction',
    detail: 'Reads tables and multi-column text',
    y: 118,
    highlight: false
  },
  {
    number: '03',
    title: 'Scoped passage retrieval',
    detail: 'Finds passages for the user’s question',
    y: 226,
    highlight: false
  },
  {
    number: '04',
    title: 'Zero-data-retention AI model',
    detail: 'Writes an answer from those passages',
    y: 318,
    highlight: false
  },
  {
    number: '05',
    title: 'Answer with page citations',
    detail: 'Returned to the reader to verify',
    y: 410,
    highlight: true
  }
] as const

const CONNECTORS = [
  { fromY: 90, toY: 116 },
  { fromY: 182, toY: 224 },
  { fromY: 290, toY: 316 },
  { fromY: 382, toY: 408 }
] as const

export function Pipeline() {
  return (
    <figure className="border-border bg-background/80 my-8 rounded-md border p-4 sm:p-6">
      <svg
        role="img"
        aria-labelledby="myhui-pipeline-title myhui-pipeline-desc"
        viewBox="0 0 380 486"
        className="text-foreground mx-auto block h-auto w-full max-w-[440px]"
      >
        <title id="myhui-pipeline-title">MyHui AI document and question pipeline</title>
        <desc id="myhui-pipeline-desc">
          Five stages from document ingestion to cited answer. Stage 1: Organization adds a document, kept separate for
          each organization. Stage 2: Layout-aware extraction reads tables and multi-column text. When a question is
          asked, Stage 3: Scoped passage retrieval finds relevant passages from that organization&apos;s documents.
          Stage 4: A zero-data-retention AI model writes an answer from those passages. Stage 5: The answer returns to
          the reader with page citations.
        </desc>

        <text
          x="12"
          y="16"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.08em"
        >
          INGESTION
        </text>

        <text
          x="12"
          y="214"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.08em"
        >
          QUESTION ASKED
        </text>

        {CONNECTORS.map(({ fromY, toY }) => (
          <g key={`${fromY}-${toY}`} stroke="var(--muted-foreground)" strokeOpacity="0.65" fill="none">
            <line x1="190" y1={fromY} x2="190" y2={toY - 2} strokeWidth="1.25" />
            <path
              d={`M185 ${toY - 7} L190 ${toY - 1} L195 ${toY - 7}`}
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}

        {STAGES.map((stage) => (
          <g key={stage.number}>
            <rect
              x="12"
              y={stage.y}
              width="356"
              height="64"
              rx="6"
              fill="var(--background)"
              stroke={stage.highlight ? 'var(--star)' : 'currentColor'}
              strokeOpacity={stage.highlight ? 0.55 : 0.22}
              strokeWidth="1"
            />
            <text
              x="28"
              y={stage.y + 36}
              fill="var(--star)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              fontWeight="500"
            >
              {stage.number}
            </text>
            <text
              x="58"
              y={stage.y + 27}
              fill="currentColor"
              fontFamily="var(--font-sans)"
              fontSize="14"
              fontWeight="600"
            >
              {stage.title}
            </text>
            <text x="58" y={stage.y + 47} fill="var(--muted-foreground)" fontFamily="var(--font-sans)" fontSize="12.5">
              {stage.detail}
            </text>
          </g>
        ))}
      </svg>

      <figcaption className="text-muted-foreground mt-4 text-center text-xs leading-relaxed">
        Document ingestion and question answering stages in MyHui AI.
      </figcaption>
    </figure>
  )
}
