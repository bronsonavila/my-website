import { AboutSection } from '@/components/home/AboutSection'
import { ContactSection } from '@/components/home/ContactSection'
import { EducationSection } from '@/components/home/EducationSection'
import { ExperienceSection } from '@/components/home/ExperienceSection'
import { GalleriesSection } from '@/components/home/GalleriesSection'
import { Hero } from '@/components/home/Hero'
import { ProjectsSection } from '@/components/home/ProjectsSection'
import { PageMotion } from '@/components/home/PageMotion'

export default function Home() {
  return (
    <main id="main">
      <PageMotion />
      <Hero />

      <AboutSection />

      <ExperienceSection />

      <ProjectsSection />

      <EducationSection />

      <GalleriesSection />

      <ContactSection />
    </main>
  )
}
