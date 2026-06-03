import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, FileText } from 'lucide-react'
import { profile } from '@/data/profile'
import { TextReveal } from '@/components/shared/TextReveal'
import { MagneticButton } from '@/components/shared/MagneticButton'
import { Button } from '@/components/ui/button'
import { HeroVisual } from '@/components/hero/HeroVisual'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/motionVariants'

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center pt-24 pb-12 md:pb-16"
      aria-label="Introduction"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div style={{ y, opacity }} className="max-w-xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={staggerItem} className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-text-secondary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {profile.statusLabel}
              </span>
            </motion.div>

            <TextReveal
              text={profile.name}
              as="h1"
              className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
              delay={0.2}
            />

            <motion.p
              variants={staggerItem}
              className="mt-6 text-base leading-relaxed text-text-secondary md:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="mt-4 flex flex-wrap gap-2"
            >
              {profile.roles.map((role) => (
                <span
                  key={role}
                  className="text-xs text-text-secondary/80 before:mr-2 before:text-accent before:content-['·'] first:before:content-none first:before:mr-0"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <MagneticButton>
                <Button size="lg" onClick={() => scrollTo('projects')}>
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </MagneticButton>
              <MagneticButton href={profile.resumeUrl}>
                <Button variant="outline" size="lg">
                  <FileText className="h-4 w-4" />
                  Resume
                </Button>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      >
        <div className="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  )
}
