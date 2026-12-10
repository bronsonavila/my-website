import { projects } from '@/content/projects'
import { Section } from './Section'
import type { CSSProperties } from 'react'

const ROW =
  'work-link sheen-row group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-t py-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-8 sm:py-5'

export function ProjectsSection() {
  return (
    <Section id="work" label="Work">
      <ul className="peer-dim -mt-4 border-b text-[0.9375rem] sm:-mt-5 [&>li:first-child>*]:border-t-0">
        {projects.map((project, index) => {
          const { live, source } = project.links

          return (
            <li className="peer-row reveal-item" key={project.slug} style={{ '--stagger': index } as CSSProperties}>
              <a className={ROW} href={live ?? source ?? '#'}>
                <span className="text-foreground col-start-1 row-start-1 flex items-baseline gap-2.5">
                  <span aria-hidden="true" className="text-faint/65 font-mono text-[0.6875rem] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="quiet-link-in">{project.name}</span>
                </span>
                <span className="text-muted-foreground group-hover:text-foreground col-span-2 row-start-2 transition-colors duration-300 motion-reduce:transition-none sm:col-span-1 sm:col-start-2 sm:row-start-1">
                  {project.hook}
                </span>
                <span
                  aria-hidden="true"
                  className="row-arrow text-faint col-start-2 row-start-1 font-mono text-xs sm:col-start-3"
                >
                  <span>↗</span>
                  <span>↗</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
