export type PlaceholderProps = {
  kind: 'screenshot' | 'clip'
  id: string
  brief: string
  aspect?: string
}

const LABELS: Record<PlaceholderProps['kind'], string> = {
  screenshot: 'Screenshot to come',
  clip: 'Clip to come'
}

function normalizeAspectRatio(aspect?: string): string {
  if (!aspect) return '16 / 9'
  const cleaned = aspect.trim()
  if (/^\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?$/.test(cleaned)) {
    return cleaned.replace(/\s*\/\s*/, ' / ')
  }
  return '16 / 9'
}

export function Placeholder({ kind, id, brief, aspect }: PlaceholderProps) {
  const aspectRatio = normalizeAspectRatio(aspect)
  const label = LABELS[kind]

  return (
    <figure
      id={id}
      data-placeholder-kind={kind}
      className="border-muted-foreground/40 bg-background/70 my-8 flex w-full flex-col items-center justify-center rounded-md border border-dashed px-5 py-8 text-center sm:px-8"
      style={{ aspectRatio }}
    >
      <p className="text-star font-mono text-xs tracking-wider uppercase">Placeholder · {label}</p>

      <figcaption className="text-muted-foreground mt-3 max-w-prose text-sm leading-relaxed">{brief}</figcaption>

      <p className="text-muted-foreground/70 mt-4 font-mono text-xs">{id}</p>
    </figure>
  )
}
