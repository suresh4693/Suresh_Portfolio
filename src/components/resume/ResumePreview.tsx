import { ExternalLink } from 'lucide-react'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

interface ResumePreviewProps {
  height?: number
  className?: string
}

export function ResumePreview({ height, className }: ResumePreviewProps) {
  const pdfSrc = `${profile.resumeUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`

  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-surface shadow-2xl',
        className
      )}
      style={height ? { height: `${height}px` } : undefined}
    >
      {/* Preview toolbar */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.06] bg-bg-secondary px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
          <div className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
          <div className="h-2 w-2 rounded-full bg-white/20" aria-hidden />
          <span className="ml-2 text-xs text-text-secondary">Resume.pdf</span>
        </div>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-accent transition-colors hover:text-accent-hover"
        >
          Open
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </div>

      {/* PDF embed */}
      <div className="relative min-h-[360px] flex-1 bg-[#1a1a1a] lg:min-h-0">
        <iframe
          src={pdfSrc}
          title={`${profile.name} resume preview`}
          className="absolute inset-0 h-full w-full border-0"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-surface/80 to-transparent"
          aria-hidden
        />
      </div>

      <p className="sr-only">
        Embedded preview of {profile.name}&apos;s resume. Use the download button to save a copy.
      </p>
    </div>
  )
}
