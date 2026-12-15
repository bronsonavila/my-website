import { projects } from '@/content/projects'
import { Section } from './Section'
import { cn, noWidow } from '@/lib/utils'
import type { CSSProperties } from 'react'

// 'https://www.myhui.ai/' → 'myhui.ai'
function domain(url: string) {
  return URL.canParse(url) ? new URL(url).hostname.replace(/^www\./, '') : ''
}

function Arrow({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`row-arrow text-faint font-mono text-xs ${className}`}>
      <span>↗</span>
      <span>↗</span>
    </span>
  )
}

// Each project is one link: its name and a line on the ledger's columns, and a plate beside it.
// PageMotion unveils a plate as it scrolls into view and tips it toward a fine pointer.
export function ProjectsSection() {
  return (
    <Section id="projects" label="Projects">
      <ul className="text-[0.9375rem]">
        {projects.map((project, index) => {
          const href = project.links.live ?? project.links.source ?? '#'

          return (
            <li
              className={cn(
                'project-row sheen-row peer-row',
                index > 0 && 'border-t pt-10 sm:pt-12 lg:pt-14',
                index < projects.length - 1 && 'pb-10 sm:pb-12 lg:pb-14'
              )}
              key={project.slug}
            >
              <a
                className="project-link group grid gap-x-8 gap-y-4 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="reveal-item flex flex-col gap-1.5" style={{ '--stagger': index * 2 } as CSSProperties}>
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="text-foreground flex items-baseline gap-2.5 font-medium">
                      <span
                        aria-hidden="true"
                        className="project-index text-faint/65 font-mono text-[0.6875rem] font-normal tabular-nums"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="quiet-link-in">{project.name}</span>
                    </span>
                    <Arrow className="lg:hidden" />
                  </span>

                  <span className="text-muted-foreground group-hover:text-foreground/90 max-w-[34rem] leading-[1.6] text-pretty transition-colors duration-300 motion-reduce:transition-none">
                    {noWidow(project.hook)}
                  </span>

                  <span className="text-faint mt-auto hidden items-center gap-1.5 pt-6 font-mono text-[0.75rem] tracking-[0.03em] lg:flex">
                    <span aria-hidden="true" className="project-rule" />
                    <span className="group-hover:text-foreground transition-colors duration-300 motion-reduce:transition-none">
                      {domain(href)}
                    </span>
                    <Arrow className="" />
                  </span>
                </span>

                <span className="plate" data-watch="">
                  <span className="plate-sheet">
                    <span className="plate-media">
                      {project.image && (
                        // One fixed-size WebP per project; the plate reserves its box. They load with the page, after everything else, so none is still loading when scrolled to.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          alt={project.image.alt}
                          className="plate-art"
                          decoding="async"
                          height={project.image.height}
                          fetchPriority="low"
                          loading="eager"
                          src={project.image.src}
                          width={project.image.width}
                        />
                      )}
                    </span>
                    <span aria-hidden="true" className="plate-glare" />
                  </span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
