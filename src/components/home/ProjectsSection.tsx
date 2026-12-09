import { projectImages } from '@/content/galleries.generated'
import { projects } from '@/content/projects'
import { Section } from './Section'
import { WorkItem, WorkList } from './WorkList'

// Each row is one link: the case study when there is one, then the live site, then the source.
function toItem(project: (typeof projects)[number]): WorkItem {
  const { caseStudy, live, source } = project.links
  const image = projectImages[project.slug]
  const base = {
    hook: project.hook,
    image: image && { src: image.src, width: image.width, height: image.height },
    name: project.name,
    slug: project.slug,
    tech: project.tech
  }

  if (caseStudy) return { ...base, external: false, href: caseStudy, linkLabel: 'Case study' }
  if (live) return { ...base, external: true, href: live, linkLabel: 'Live site' }

  return { ...base, external: true, href: source ?? '#', linkLabel: 'Source' }
}

export function ProjectsSection() {
  return (
    <Section aside={`${projects.length} projects`} id="work" label="Selected work">
      <WorkList items={projects.map(toItem)} />
    </Section>
  )
}
