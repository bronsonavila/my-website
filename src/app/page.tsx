import { AboutSection } from '@/components/home/AboutSection'
import { ContactSection } from '@/components/home/ContactSection'
import { ExperienceSection } from '@/components/home/ExperienceSection'
import { GalleriesSection } from '@/components/home/GalleriesSection'
import { Hero } from '@/components/home/Hero'
import { ProjectsSection } from '@/components/home/ProjectsSection'

export default function Home() {
  return (
    <main id="main">
      <Hero />

      <ProjectsSection />

      <AboutSection />

      <ExperienceSection />

      <GalleriesSection />

      <ContactSection />
    </main>
  )
}
