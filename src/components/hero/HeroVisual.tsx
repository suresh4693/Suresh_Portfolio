import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

function IcosahedronMesh() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          color="#7C3AED"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
    </Float>
  )
}

function ParticleRing() {
  const groupRef = useRef<THREE.Group>(null)
  const count = 24

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
  })

  const particles = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2
    const radius = 2.6
    return {
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
    }
  })

  return (
    <group ref={groupRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, 0, p.z]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#7C3AED" />
      <IcosahedronMesh />
      <ParticleRing />
    </>
  )
}

function ProfileImageFallback() {
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface via-bg-secondary to-surface">
      <span className="text-5xl font-semibold tracking-tight text-white/20 md:text-6xl">
        {initials}
      </span>
    </div>
  )
}

function ProfilePortrait() {
  const [hasError, setHasError] = useState(false)
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className="relative z-10 mx-auto h-full max-h-[100%] w-auto max-w-[82%] md:max-w-[85%]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Accent ring */}
      <div
        className={cn(
          'absolute -inset-3 rounded-[1.35rem] border border-accent/25',
          !reducedMotion && 'animate-spin-slower'
        )}
        aria-hidden
      />
      <div
        className={cn(
          'absolute -inset-1.5 rounded-[1.2rem] border border-dashed border-white/10',
          !reducedMotion && 'animate-spin-slow'
        )}
        aria-hidden
      />

      <div className="relative aspect-[4/5] h-full overflow-hidden rounded-2xl border border-white/[0.1] bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
        {hasError ? (
          <ProfileImageFallback />
        ) : (
          <img
            src={profile.profileImage}
            alt={profile.profileImageAlt}
            className="h-full w-full object-cover object-top"
            onError={() => setHasError(true)}
            loading="eager"
            decoding="async"
          />
        )}

        {/* Premium overlays */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-white/[0.03]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.08]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
          aria-hidden
        />
      </div>

      {/* Corner accent */}
      <div
        className="absolute -bottom-1 -right-1 h-16 w-16 rounded-full bg-accent/20 blur-2xl"
        aria-hidden
      />
    </motion.div>
  )
}

function AmbientBackdrop() {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-30" aria-hidden>
        <div className="h-56 w-56 rounded-full border border-accent/15" />
      </div>
    )
  }

  return (
    <Suspense fallback={null}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        className="!absolute inset-0 !h-full !w-full opacity-50"
      >
        <Scene />
      </Canvas>
    </Suspense>
  )
}

export function HeroVisual() {
  return (
    <motion.div
      className="relative h-[320px] w-full md:h-[480px] lg:h-[520px]"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/50 backdrop-blur-sm">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(124,58,237,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,58,237,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px',
          }}
          aria-hidden
        />

        <AmbientBackdrop />

        <div className="relative flex h-full items-center justify-center p-6 md:p-8">
          <ProfilePortrait />
        </div>
      </div>

      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-accent/5 blur-2xl"
        aria-hidden
      />
    </motion.div>
  )
}
