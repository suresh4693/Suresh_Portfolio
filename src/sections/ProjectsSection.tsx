import { motion } from 'framer-motion'
import { ExternalLink, Code2 } from 'lucide-react'
import { projects } from '@/data/projects'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/ui/button'
import { MagneticButton } from '@/components/shared/MagneticButton'
import { cn } from '@/lib/utils'

function ProjectPreview({ accent }: { accent: string }) {
  return (
    <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl border border-white/[0.06] bg-bg-secondary">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accent}40, transparent 60%)`,
        }}
      />
      <div className="absolute inset-4 flex flex-col gap-2">
        <div className="flex gap-2">
          <div className="h-2 w-2 rounded-full bg-white/20" />
          <div className="h-2 w-2 rounded-full bg-white/20" />
          <div className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <div className="mt-4 space-y-2 flex-1">
          <div className="h-2 w-3/4 rounded bg-white/10" />
          <div className="h-2 w-1/2 rounded bg-white/5" />
          <div className="h-2 w-2/3 rounded bg-white/5" />
          <div
            className="mt-6 h-16 rounded-lg border border-white/[0.06]"
            style={{ backgroundColor: `${accent}10` }}
          />
        </div>
      </div>
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 to-transparent"
        initial={{ opacity: 0.5 }}
        whileHover={{ opacity: 0.2 }}
      />
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative section-py bg-bg-secondary/30"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Projects"
          title="Products built with purpose"
          description="End-to-end applications spanning AI tutoring, fintech workflows, and real-time collaboration."
        />

        <div id="projects-heading" className="space-y-16 md:space-y-20">
          {projects.map((project, index) => {
            const isLeft = project.layout === 'left'
            return (
              <motion.article
                key={project.id}
                className={cn(
                  'grid items-center gap-10 lg:grid-cols-2 lg:gap-16',
                  !isLeft && 'lg:[&>*:first-child]:order-2'
                )}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.4 }}
                >
                  <span
                    className="absolute -left-4 -top-6 text-6xl font-bold text-white/[0.03] md:text-8xl"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <ProjectPreview accent={project.accent} />
                </motion.div>

                <div className="max-w-lg">
                  <span
                    className="text-xs font-medium uppercase tracking-[0.2em]"
                    style={{ color: project.accent }}
                  >
                    {project.subtitle}
                  </span>
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-text-secondary leading-relaxed">
                    {project.longDescription}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/[0.06] px-3 py-1 text-xs text-text-secondary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 space-y-2">
                    {project.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: project.accent }}
                        />
                        {achievement}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <MagneticButton href={project.liveUrl} ariaLabel={`Live demo of ${project.title}`}>
                      <Button>
                        Live Demo
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </MagneticButton>
                    <MagneticButton href={project.githubUrl} ariaLabel={`GitHub repository for ${project.title}`}>
                      <Button variant="outline">
                        <Code2 className="h-4 w-4" />
                        GitHub
                      </Button>
                    </MagneticButton>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
