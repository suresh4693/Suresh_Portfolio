import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Code2, Link2 } from 'lucide-react'
import { contact } from '@/data/contact'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { MagneticButton } from '@/components/shared/MagneticButton'
import { Button } from '@/components/ui/button'
import { fadeInUp } from '@/animations/motionVariants'

const iconMap = {
  email: Mail,
  linkedin: Link2,
  github: Code2,
  location: MapPin,
} as const

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative section-py"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader label="Contact" labelOnly />

        <motion.div
          className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface/50 p-8 md:p-12 lg:p-14"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                'radial-gradient(ellipse at top right, rgba(124,58,237,0.15), transparent 60%)',
            }}
            aria-hidden
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2
                id="contact-heading"
                className="text-2xl font-semibold tracking-tight text-white md:text-3xl lg:text-4xl"
              >
                {contact.headline}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
                {contact.subheadline}
              </p>

              <motion.div
                className="mt-8"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <MagneticButton href={contact.links[0].href ?? '#'}>
                  <Button size="lg">
                    {contact.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </MagneticButton>
              </motion.div>
            </div>

            <motion.ul
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {contact.links.map((link) => {
                const Icon = iconMap[link.id as keyof typeof iconMap] ?? Mail
                const content = (
                  <div className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.12] hover:bg-white/[0.04]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-bg-primary">
                      <Icon className="h-4 w-4 text-accent" aria-hidden />
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary">{link.label}</p>
                      <p className="text-sm font-medium text-white">{link.value}</p>
                    </div>
                    {link.href && (
                      <ArrowUpRight className="ml-auto h-4 w-4 text-text-secondary" />
                    )}
                  </div>
                )

                return (
                  <li key={link.id}>
                    {link.href ? (
                      <a
                        href={link.href}
                        className="block"
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        aria-label={`${link.label}: ${link.value}`}
                      >
                        {content}
                      </a>
                    ) : (
                      <div aria-label={`${link.label}: ${link.value}`}>{content}</div>
                    )}
                  </li>
                )
              })}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
