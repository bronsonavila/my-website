import { AboutSection } from '@/components/home/AboutSection'
import { ContactSection } from '@/components/home/ContactSection'
import { ExperienceSection } from '@/components/home/ExperienceSection'
import { GalleriesSection } from '@/components/home/GalleriesSection'
import { IntroSection } from '@/components/home/IntroSection'
import { ProjectsSection } from '@/components/home/ProjectsSection'

export default async function Home() {
  return (
    <main
      className="max-w-showcase mx-auto space-y-24 px-6 pt-16 pb-12 md:space-y-32 md:px-10 md:pt-24 lg:pt-32"
      id="main"
    >
      <IntroSection />

      <AboutSection />

      <ExperienceSection />

      <ProjectsSection />

      <GalleriesSection />

      <ContactSection />
    </main>
  )
}
