import { projects } from '@/content/projects'
import { Section } from './Section'
import Link from 'next/link'

const ROW =
  'group grid gap-x-8 gap-y-1 border-t py-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] sm:items-baseline'

export function ProjectsSection() {
  return (
    <Section id="work" label="Work">
      <ul className="work-list border-b text-[0.9375rem] [&>li:first-child>*]:border-t-0 [&>li:first-child>*]:pt-0">
        {projects.map((project) => {
          const { caseStudy, live, source } = project.links
          const inner = (
            <>
              <span className="text-foreground">{project.name}</span>
              <span className="text-muted-foreground">{project.hook}</span>
              <span aria-hidden="true" className="text-faint hidden sm:block">
                {caseStudy ? '→' : '↗'}
              </span>
            </>
          )

          return (
            <li className="reveal" key={project.slug}>
              {caseStudy ? (
                <Link className={ROW} href={caseStudy}>
                  {inner}
                </Link>
              ) : (
                <a className={ROW} href={live ?? source ?? '#'}>
                  {inner}
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
