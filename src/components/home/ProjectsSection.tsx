import { projects } from '@/content/projects'
import { Section } from './Section'

const ROW =
  'group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-t py-4 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-8 sm:py-5'

export function ProjectsSection() {
  return (
    <Section id="work" label="Work">
      <ul className="-mt-4 border-b text-[0.9375rem] sm:-mt-5 [&>li:first-child>*]:border-t-0">
        {projects.map((project) => {
          const { live, source } = project.links

          return (
            <li key={project.slug}>
              <a className={ROW} href={live ?? source ?? '#'}>
                <span className="text-foreground col-start-1 row-start-1">
                  <span className="quiet-link-in">{project.name}</span>
                </span>
                <span className="text-muted-foreground group-hover:text-foreground col-span-2 row-start-2 transition-colors duration-300 motion-reduce:transition-none sm:col-span-1 sm:col-start-2 sm:row-start-1">
                  {project.hook}
                </span>
                <span
                  aria-hidden="true"
                  className="text-faint group-hover:text-foreground col-start-2 row-start-1 font-mono text-xs transition-transform duration-300 ease-[var(--ease-quiet)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none sm:col-start-3"
                >
                  ↗
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
