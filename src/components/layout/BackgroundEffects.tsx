import { useMouseGlow } from '@/hooks/useMouseGlow'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

export function BackgroundEffects() {
  const glowRef = useMouseGlow()
  const reducedMotion = useReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* Animated grid */}
      <div
        className={cn(
          'absolute inset-0 opacity-[0.35]',
          !reducedMotion && 'animate-grid-drift'
        )}
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 70%)',
        }}
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating light blobs */}
      <div
        className={cn(
          'absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]',
          !reducedMotion && 'animate-float-slow'
        )}
      />
      <div
        className={cn(
          'absolute -right-32 top-1/2 h-[400px] w-[400px] rounded-full bg-violet-600/8 blur-[100px]',
          !reducedMotion && 'animate-float-slower'
        )}
      />

      {/* Gradient spotlight */}
      <div
        className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(124,58,237,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Mouse-follow glow */}
      {!reducedMotion && (
        <div
          ref={glowRef}
          className="absolute h-[400px] w-[400px] rounded-full opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
            willChange: 'transform',
          }}
        />
      )}

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg-primary/80" />
    </div>
  )
}
