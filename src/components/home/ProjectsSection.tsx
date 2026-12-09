import { ProjectCard, ProjectLinks, TechList } from '@/components/ProjectCard'
import { projectImages } from '@/content/galleries.generated'
import { projects } from '@/content/projects'
import { SectionHeading } from './SectionHeading'
import Image from 'next/image'

export function ProjectsSection() {
  const flagship = projects.filter((project) => project.tier === 'flagship')
  const featured = projects.filter((project) => project.tier === 'featured')
  const minor = projects.filter((project) => project.tier === 'minor')

  return (
    <section aria-labelledby="work-heading" className="scroll-mt-12" id="work">
      <SectionHeading id="work-heading">Work</SectionHeading>

      {flagship.map((project) => {
        const image = projectImages[project.slug]

        return (
          <article className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12" key={project.slug}>
            {image && (
              // The current asset is a logo card that repeats the heading, so it has no alt text.
              <Image
                alt=""
                blurDataURL={image.blurDataURL}
                className="border-border h-auto w-full rounded-lg border lg:col-span-7"
                height={image.height}
                placeholder="blur"
                sizes="(min-width: 1120px) 590px, (min-width: 1024px) 52vw, 100vw"
                src={image.src}
                width={image.width}
              />
            )}

            <div className="min-w-0 lg:col-span-5">
              <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{project.name}</h3>

              <p className="text-muted-foreground mt-4 max-w-prose text-lg leading-relaxed">{project.hook}</p>

              <TechList className="mt-5" tech={project.tech} />

              <ProjectLinks className="mt-4 text-base" project={project} />
            </div>
          </article>
        )
      })}

      {featured.length > 0 && (
        <ul className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2">
          {featured.map((project) => (
            <li className="min-w-0" key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}

      {minor.length > 0 && (
        <>
          <h3 className="text-muted-foreground mt-16 mb-4 font-mono text-xs font-medium tracking-widest uppercase">
            Other projects
          </h3>

          <ul className="border-border border-b">
            {minor.map((project) => (
              <li
                className="border-border border-t py-4 md:grid md:grid-cols-[14rem_minmax(0,1fr)_auto] md:items-baseline md:gap-x-10"
                key={project.slug}
              >
                <h4 className="font-semibold">{project.name}</h4>

                <p className="text-muted-foreground mt-1 max-w-prose md:mt-0">{project.hook}</p>

                <ProjectLinks className="mt-1 md:mt-0" project={project} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
