import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { projectImages } from '@/content/galleries.generated'
import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/content/types'

const LINK = 'inline-block py-1 underline decoration-1 underline-offset-4'

export function TechList({ className, tech }: { className?: string; tech: string[] }) {
  return (
    <ul aria-label="Technologies" className={cn('flex flex-wrap gap-1.5', className)}>
      {tech.slice(0, 5).map((item) => (
        <li key={item}>
          <Badge className="text-muted-foreground font-mono font-normal" variant="outline">
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  )
}

// Each link is its own tab stop. The project name is appended for screen readers so that
// "Live site" and "Source" stay distinct when links are listed out of context.
export function ProjectLinks({ className, project }: { className?: string; project: Project }) {
  const { caseStudy, live, source } = project.links
  const suffix = <span className="sr-only">: {project.name}</span>

  return (
    <ul className={cn('flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium', className)}>
      {caseStudy && (
        <li>
          <Link className={LINK} href={caseStudy}>
            Case study{suffix}
          </Link>
        </li>
      )}

      {live && (
        <li>
          <a className={LINK} href={live}>
            Live site{suffix}
          </a>
        </li>
      )}

      {source && (
        <li>
          <a className={LINK} href={source}>
            Source{suffix}
          </a>
        </li>
      )}
    </ul>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const image = projectImages[project.slug]

  return (
    <article>
      {image && (
        <Image
          alt={`Screenshot of ${project.name}`}
          blurDataURL={image.blurDataURL}
          className="border-border h-auto w-full rounded-lg border brightness-90"
          height={image.height}
          placeholder="blur"
          sizes="(min-width: 1120px) 496px, (min-width: 640px) 45vw, 100vw"
          src={image.src}
          width={image.width}
        />
      )}

      <h3 className="mt-5 font-serif text-2xl leading-tight">{project.name}</h3>

      <p className="text-muted-foreground mt-2 max-w-prose leading-relaxed">{project.hook}</p>

      <TechList className="mt-4" tech={project.tech} />

      <ProjectLinks className="mt-3" project={project} />
    </article>
  )
}
