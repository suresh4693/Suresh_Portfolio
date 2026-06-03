import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import { profile } from '@/data/profile'
import { resumeHighlights } from '@/data/resume'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { Button } from '@/components/ui/button'
import { MagneticButton } from '@/components/shared/MagneticButton'
import { GlassCard } from '@/components/shared/GlassCard'
import { ResumePreview } from '@/components/resume/ResumePreview'
import { useElementHeight } from '@/hooks/useElementHeight'

export function ResumeSection() {
  const summaryRef = useRef<HTMLDivElement>(null)
  const summaryHeight = useElementHeight(summaryRef)

  return (
    <section
      id="resume"
      className="relative section-py"
      aria-labelledby="resume-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          label="Resume"
          title="Experience at a glance"
          description="A concise overview of skills, projects, and achievements — ready to share."
        />

        <motion.div
          id="resume-heading"
          className="grid gap-6 lg:grid-cols-2 lg:gap-8 lg:items-start"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div ref={summaryRef}>
            <GlassCard className="p-8 md:p-12" hover={false}>
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.08] bg-accent/10">
                  <FileText className="h-6 w-6 text-accent" aria-hidden />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{profile.name}</h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {profile.roles.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {resumeHighlights.map((line) => (
                  <div key={line} className="flex items-center gap-3">
                    <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                    <span className="text-sm text-text-secondary">{line}</span>
                  </div>
                ))}
              </div>

              <MagneticButton
                href={profile.resumeUrl}
                className="mt-8 block w-full sm:w-auto"
                ariaLabel="Download resume PDF"
              >
                <Button size="lg" className="w-full sm:w-auto">
                  <Download className="h-4 w-4" />
                  Download Resume
                </Button>
              </MagneticButton>
            </GlassCard>
          </div>

          <div className="relative">
            <ResumePreview height={summaryHeight} className="w-full lg:mx-0" />
            <div
              className="pointer-events-none absolute -inset-4 -z-10 rounded-2xl bg-accent/10 blur-3xl"
              aria-hidden
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
