import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import type { ComponentPropsWithoutRef } from 'react'
import { CitationFlow } from '@/components/case-study/CitationFlow'
import { Decision } from '@/components/case-study/Decision'
import { Pipeline } from '@/components/case-study/Pipeline'
import { Placeholder } from '@/components/case-study/Placeholder'
import { getAllCaseStudies, getCaseStudy, getCaseStudyMeta } from '@/lib/case-studies'

export const dynamicParams = false

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllCaseStudies().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const meta = getCaseStudyMeta(slug)
  if (!meta) return {}

  const canonical = `/work/${meta.slug}`

  return {
    title: meta.title,
    description: meta.summary,
    alternates: { canonical },
    openGraph: {
      title: meta.title,
      description: meta.summary,
      type: 'article',
      url: canonical
    },
    twitter: {
      title: meta.title,
      description: meta.summary
    }
  }
}

const mdxComponents = {
  Placeholder,
  Decision,
  CitationFlow,
  Pipeline,
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      className="text-foreground mt-14 mb-4 scroll-mt-20 font-serif text-2xl font-normal tracking-tight sm:text-3xl"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<'h3'>) => (
    <h3 className="text-foreground mt-8 mb-3 text-lg font-medium tracking-tight" {...props} />
  ),
  h4: (props: ComponentPropsWithoutRef<'h4'>) => (
    <h4
      className="text-muted-foreground mt-5 mb-1.5 font-mono text-xs font-medium tracking-wider uppercase"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<'p'>) => <p className="text-foreground/90 my-4 leading-relaxed" {...props} />,
  a: (props: ComponentPropsWithoutRef<'a'>) => (
    <a className="text-star decoration-star/40 hover:decoration-star underline underline-offset-4" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    <ul className="text-foreground/90 my-4 list-disc space-y-2 pl-5 leading-relaxed" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol className="text-foreground/90 my-4 list-decimal space-y-2 pl-5 leading-relaxed" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<'li'>) => <li className="leading-relaxed" {...props} />,
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote className="border-border text-muted-foreground my-6 border-l-2 pl-4 italic" {...props} />
  ),
  hr: (props: ComponentPropsWithoutRef<'hr'>) => <hr className="border-border my-10" {...props} />,
  strong: (props: ComponentPropsWithoutRef<'strong'>) => <strong className="text-foreground font-semibold" {...props} />
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)
  if (!caseStudy) notFound()

  const { meta, source } = caseStudy

  return (
    <main id="main" className="max-w-showcase mx-auto px-6 pt-10 pb-24 font-sans md:px-8 md:pt-16 md:pb-32">
      <div className="mx-auto max-w-prose">
        <nav aria-label="Back to home" className="mb-10">
          <Link
            href="/"
            className="text-muted-foreground hover:text-star inline-flex items-center gap-1.5 text-sm transition-colors motion-reduce:transition-none"
          >
            <span aria-hidden="true">←</span>
            <span>Bronson Avila</span>
          </Link>
        </nav>

        <article>
          <header className="border-border border-b pb-10">
            <h1 className="text-foreground font-serif text-4xl font-normal tracking-tight sm:text-5xl">{meta.title}</h1>

            <p className="text-muted-foreground mt-4 text-lg leading-relaxed">{meta.summary}</p>

            <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Role</dt>
                <dd className="text-foreground mt-1">{meta.role}</dd>
              </div>

              <div>
                <dt className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Period</dt>
                <dd className="text-foreground mt-1">{meta.period}</dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="text-muted-foreground font-mono text-xs tracking-wider uppercase">Stack</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-2">
                    {meta.stack.map((item) => (
                      <li
                        key={item}
                        className="border-border text-muted-foreground rounded-sm border px-2 py-0.5 font-mono text-xs"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </header>

          <div className="mt-10">
            <MDXRemote source={source} components={mdxComponents} />
          </div>
        </article>

        <footer className="border-border mt-16 border-t pt-8">
          <Link
            href="/"
            className="text-muted-foreground hover:text-star inline-flex items-center gap-1.5 text-sm transition-colors motion-reduce:transition-none"
          >
            <span aria-hidden="true">←</span>
            <span>Bronson Avila</span>
          </Link>
        </footer>
      </div>
    </main>
  )
}
