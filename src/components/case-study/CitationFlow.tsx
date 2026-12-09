'use client'

import { useId, useState } from 'react'

type Citation = {
  id: 'pets-limit' | 'pets-registration'
  number: number
  page: number
  section: string
  before: string
  quote: string
  after: string
}

const SAMPLE_DOCUMENT_TITLE = 'Sample House Rules'

const CITATIONS: Record<Citation['id'], Citation> = {
  'pets-limit': {
    id: 'pets-limit',
    number: 1,
    page: 4,
    section: 'Section 3.2 · Household Pets',
    before: 'Quiet domestic animals are permitted in residential units subject to these rules. ',
    quote: 'Each unit may house up to two domestic pets, provided their combined weight does not exceed 50 pounds.',
    after: ' Pets must remain on a leash in all common hallways, elevators, and grounds.'
  },
  'pets-registration': {
    id: 'pets-registration',
    number: 2,
    page: 9,
    section: 'Section 6.1 · Pet Registration',
    before: 'The management office maintains a directory of animals living in the building. ',
    quote:
      'Owners and tenants must register each pet with the building office within 14 days of move-in and provide current vaccination records.',
    after: ' Registration is renewed annually at no fee.'
  }
}

export function CitationFlow() {
  const [activeId, setActiveId] = useState<Citation['id'] | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const panelId = useId()

  const activeCitation = activeId ? CITATIONS[activeId] : null

  const toggleCitation = (id: Citation['id']) => {
    const nextId = activeId === id ? null : id
    setActiveId(nextId)

    if (nextId) {
      const target = CITATIONS[nextId]
      setAnnouncement(
        `Showing citation ${target.number} from page ${target.page} of ${SAMPLE_DOCUMENT_TITLE}, with the quoted sentence highlighted.`
      )
    } else {
      setAnnouncement('Cited source page closed.')
    }
  }

  const closeSource = () => {
    setActiveId(null)
    setAnnouncement('Cited source page closed.')
  }

  const renderCitationButton = (citation: Citation) => {
    const isExpanded = activeId === citation.id

    return (
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        aria-label={`Citation ${citation.number}, page ${citation.page}`}
        onClick={() => toggleCitation(citation.id)}
        className={`mx-1 inline-flex min-h-6 min-w-6 items-center justify-center rounded-xs border px-1.5 align-baseline font-mono text-xs transition-colors motion-reduce:transition-none ${
          isExpanded
            ? 'border-star bg-star text-primary-foreground font-semibold'
            : 'border-border text-star hover:border-star'
        }`}
      >
        [{citation.number}]
      </button>
    )
  }

  return (
    <section
      aria-label="Interactive citation demo"
      className="border-border bg-background/80 my-8 rounded-md border p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Interactive demo</p>
        <p className="text-muted-foreground font-mono text-xs">Sample document, invented for this demo</p>
      </div>

      <div className="border-border mt-4 border-t pt-4">
        <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Question</p>
        <p className="text-foreground mt-1.5 text-sm leading-relaxed sm:text-base">
          Can residents keep a dog in a unit, and what is required after moving in?
        </p>
      </div>

      <div className="border-border mt-4 border-t pt-4">
        <p className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Answer</p>
        <p className="text-foreground/90 mt-1.5 text-sm leading-relaxed sm:text-base">
          Residents may keep up to two domestic pets per unit, with a combined weight limit of 50 pounds
          {renderCitationButton(CITATIONS['pets-limit'])}. Each pet must be registered with the building office within
          14 days of move-in with current vaccination records
          {renderCitationButton(CITATIONS['pets-registration'])}.
        </p>

        {!activeCitation && (
          <p className="text-muted-foreground mt-3 text-xs">
            Select citation [1] or [2] to view the cited page and highlighted quote.
          </p>
        )}
      </div>

      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <div id={panelId} hidden={!activeCitation}>
        {activeCitation && (
          <div
            aria-label={`${SAMPLE_DOCUMENT_TITLE}, page ${activeCitation.page}`}
            className="border-border bg-background mt-5 rounded-sm border p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-foreground text-sm font-medium">
                  {SAMPLE_DOCUMENT_TITLE} · Page {activeCitation.page}
                </p>
                <p className="text-muted-foreground mt-0.5 font-mono text-xs">
                  {activeCitation.section} · Sample document, invented for this demo
                </p>
              </div>

              <button
                type="button"
                onClick={closeSource}
                className="border-border text-muted-foreground hover:border-star hover:text-star rounded-xs border px-2 py-1 font-mono text-xs transition-colors motion-reduce:transition-none"
              >
                Close
              </button>
            </div>

            <p className="border-border text-muted-foreground mt-3 border-t pt-3 text-sm leading-relaxed">
              {activeCitation.before}
              <mark className="bg-star/20 text-foreground border-star rounded-xs border-b px-1 py-0.5">
                {activeCitation.quote}
              </mark>
              {activeCitation.after}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
