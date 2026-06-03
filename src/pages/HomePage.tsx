import { useEffect } from 'react'
import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { ImpactSection } from '@/sections/ImpactSection'
import { CodingJourneySection } from '@/sections/CodingJourneySection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { TechStackSection } from '@/sections/TechStackSection'
import { AchievementsSection } from '@/sections/AchievementsSection'
import { ResumeSection } from '@/sections/ResumeSection'
import { ContactSection } from '@/sections/ContactSection'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initSectionParallax, refreshScrollTriggers } from '@/animations/gsapScroll'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function HomePage() {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    initSectionParallax('[data-parallax]')
    refreshScrollTriggers()
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [reducedMotion])

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ImpactSection />
      <CodingJourneySection />
      <ProjectsSection />
      <TechStackSection />
      <AchievementsSection />
      <ResumeSection />
      <ContactSection />
    </main>
  )
}
