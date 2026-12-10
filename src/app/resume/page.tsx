import { site } from '@/content/site'
import type { Metadata } from 'next'

// The resume opens here, in its own tab, so the tab carries the site's favicon and title; a raw PDF
// tab shows neither. Phones and browsers without a built-in PDF viewer go straight to the file.
const pdf = '/resume.pdf'

export const metadata: Metadata = {
  alternates: { canonical: './' },
  title: { absolute: `${site.name} · Resume` }
}

const toFile = `if(!navigator.pdfViewerEnabled||matchMedia('(pointer:coarse) and (max-width:768px)').matches)location.replace('${pdf}')`

export default function ResumePage() {
  return (
    <main className="fixed inset-0" id="main">
      <script dangerouslySetInnerHTML={{ __html: toFile }} />
      <object aria-label={`${site.name} · Resume`} className="block size-full" data={pdf} type="application/pdf">
        <p className="flex size-full items-center justify-center text-[0.9375rem]">
          <a className="quiet-link text-muted-foreground" href={pdf}>
            Open the resume (PDF)
          </a>
        </p>
      </object>
    </main>
  )
}
