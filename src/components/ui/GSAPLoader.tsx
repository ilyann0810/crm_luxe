'use client'

import { useEffect, useRef, useState, createContext, useContext } from 'react'
import { gsap } from 'gsap'

// Context to share loading state
const LoadingContext = createContext({ isLoaded: false })
export const useLoadingState = () => useContext(LoadingContext)

interface GSAPLoaderProps {
  children: React.ReactNode
  minimumLoadTime?: number
}

export function GSAPLoader({ children, minimumLoadTime = 2500 }: GSAPLoaderProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  const loaderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!loaderRef.current) return

    const ctx = gsap.context(() => {
      // Initial state - everything hidden
      gsap.set(['.loader-logo', '.loader-ring', '.loader-text', '.loader-progress', '.loader-corner'], {
        opacity: 0
      })

      // Master timeline
      const tl = gsap.timeline()

      // 1. Logo fades in with scale
      tl.to('.loader-logo', {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)'
      })

      // 2. Rings appear
      .to('.loader-ring', {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out'
      }, '-=0.3')

      // 3. Text reveals
      .to('.loader-letter', {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power3.out'
      }, '-=0.2')

      // 4. Progress bar
      .to('.loader-progress', {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      }, '-=0.2')

      // 5. Corners
      .to('.loader-corner', {
        opacity: 1,
        duration: 0.4,
        stagger: 0.05
      }, '-=0.3')

      // Continuous animations
      // Logo glow pulse
      gsap.to('.logo-glow', {
        opacity: 0.4,
        scale: 1.3,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      })

      // Ring rotations
      gsap.to('.ring-1', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none'
      })

      gsap.to('.ring-2', {
        rotation: -360,
        duration: 15,
        repeat: -1,
        ease: 'none'
      })

      gsap.to('.ring-3', {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: 'none'
      })

      // Floating particles
      gsap.to('.particle', {
        y: -20,
        opacity: 0,
        duration: 2,
        repeat: -1,
        stagger: {
          each: 0.3,
          repeat: -1
        },
        ease: 'power1.out'
      })

    }, loaderRef)

    // Progress animation
    const startTime = Date.now()
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const targetProgress = Math.min(95, (elapsed / minimumLoadTime) * 100)
      setProgress(prev => Math.max(prev, targetProgress))
    }, 30)

    // Complete after minimum time
    const timer = setTimeout(() => {
      setProgress(100)

      // Exit animation
      const exitTl = gsap.timeline({
        onComplete: () => {
          setIsLoading(false)
          setTimeout(() => setIsLoaded(true), 50)
        }
      })

      exitTl
        .to('.loader-content', {
          scale: 0.9,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in'
        })
        .to(loaderRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut'
        }, '-=0.2')

    }, minimumLoadTime)

    return () => {
      ctx.revert()
      clearInterval(progressInterval)
      clearTimeout(timer)
    }
  }, [minimumLoadTime])

  return (
    <LoadingContext.Provider value={{ isLoaded }}>
      {isLoading && (
        <div
          ref={loaderRef}
          className="fixed inset-0 z-[9999] bg-neutral-950 overflow-hidden"
        >
          {/* Background gradient */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse at 50% 50%, rgba(201, 162, 39, 0.08) 0%, transparent 60%)',
              }}
            />
            {/* Subtle grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(rgba(201, 162, 39, 0.5) 1px, transparent 1px),
                                  linear-gradient(90deg, rgba(201, 162, 39, 0.5) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
              }}
            />
          </div>

          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="particle absolute w-1 h-1 rounded-full bg-primary-500/30"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${50 + Math.random() * 50}%`,
                  animationDelay: `${Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          {/* Main content */}
          <div className="loader-content absolute inset-0 flex items-center justify-center">
            <div className="relative flex flex-col items-center gap-10">

              {/* Logo section */}
              <div className="relative">
                {/* Animated rings */}
                <div className="ring-1 loader-ring absolute -inset-16 rounded-full border border-primary-500/10" style={{ opacity: 0, scale: 0.8 }} />
                <div className="ring-2 loader-ring absolute -inset-24 rounded-full border border-primary-500/5" style={{ opacity: 0, scale: 0.8 }}>
                  {/* Ring dots */}
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full bg-primary-500/40"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${i * 45}deg) translateX(96px) translateY(-50%)`
                      }}
                    />
                  ))}
                </div>
                <div className="ring-3 loader-ring absolute -inset-32 rounded-full border border-primary-500/[0.03]" style={{ opacity: 0, scale: 0.8 }} />

                {/* Logo glow */}
                <div className="logo-glow absolute -inset-8 rounded-2xl bg-primary-500/20 blur-3xl" />

                {/* Main logo */}
                <div
                  className="loader-logo relative w-24 h-24 rounded-2xl flex items-center justify-center overflow-hidden"
                  style={{
                    opacity: 0,
                    scale: 0.5,
                    background: 'linear-gradient(135deg, #fde047 0%, #c9a227 50%, #a78b1a 100%)',
                    boxShadow: '0 0 60px rgba(201, 162, 39, 0.4), inset 0 1px 0 rgba(255,255,255,0.3)'
                  }}
                >
                  {/* Inner highlight */}
                  <div className="absolute inset-[2px] rounded-xl bg-gradient-to-br from-white/20 to-transparent" />

                  {/* Letter */}
                  <span className="relative text-4xl font-display font-bold text-black/90">L</span>

                  {/* Shine effect */}
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-200%]"
                    style={{
                      animation: 'shine 3s ease-in-out infinite'
                    }}
                  />
                </div>
              </div>

              {/* Brand text */}
              <div className="loader-text flex items-center gap-1">
                {['L', 'u', 'x', 'e', 'C', 'R', 'M'].map((letter, i) => (
                  <span
                    key={i}
                    className={`loader-letter text-3xl font-display font-semibold tracking-wide ${
                      i >= 4 ? 'text-primary-500' : 'text-white'
                    }`}
                    style={{ opacity: 0, transform: 'translateY(20px)' }}
                  >
                    {letter}
                  </span>
                ))}
              </div>

              {/* Progress section */}
              <div
                className="loader-progress w-64 space-y-4"
                style={{ opacity: 0, transform: 'translateY(10px)' }}
              >
                {/* Progress bar */}
                <div className="relative">
                  <div className="h-[2px] bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-150 ease-out"
                      style={{
                        width: `${progress}%`,
                        background: 'linear-gradient(90deg, #a78b1a 0%, #c9a227 50%, #fde047 100%)'
                      }}
                    />
                  </div>
                  {/* Progress glow */}
                  <div
                    className="absolute top-0 h-[2px] rounded-full blur-sm transition-all duration-150"
                    style={{
                      width: `${progress}%`,
                      background: 'linear-gradient(90deg, #a78b1a 0%, #c9a227 50%, #fde047 100%)'
                    }}
                  />
                </div>

                {/* Loading text */}
                <p className="text-center text-xs text-neutral-500 tracking-[0.2em] uppercase">
                  Loading Experience
                </p>
              </div>
            </div>
          </div>

          {/* Corner decorations */}
          {[
            'top-8 left-8',
            'top-8 right-8',
            'bottom-8 left-8',
            'bottom-8 right-8',
          ].map((pos, i) => (
            <div
              key={i}
              className={`loader-corner absolute ${pos} w-20 h-20`}
              style={{ opacity: 0 }}
            >
              <div className={`absolute ${i % 2 === 0 ? 'left-0' : 'right-0'} ${i < 2 ? 'top-0' : 'bottom-0'} w-px h-8 bg-gradient-to-b from-primary-500/20 to-transparent`} />
              <div className={`absolute ${i % 2 === 0 ? 'left-0' : 'right-0'} ${i < 2 ? 'top-0' : 'bottom-0'} h-px w-8 bg-gradient-to-r from-primary-500/20 to-transparent`} />
            </div>
          ))}

          {/* Inline keyframes */}
          <style jsx>{`
            @keyframes shine {
              0%, 100% { transform: translateX(-200%) skewX(-12deg); }
              50% { transform: translateX(200%) skewX(-12deg); }
            }
          `}</style>
        </div>
      )}

      {/* Page content - only render when not loading to ensure clean state */}
      {!isLoading && (
        <div className="animate-fade-in">
          {children}
        </div>
      )}
    </LoadingContext.Provider>
  )
}

// Hero reveal animation wrapper
export function HeroReveal({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  const { isLoaded } = useLoadingState()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isLoaded && ref.current) {
      gsap.fromTo(ref.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      )
    }
  }, [isLoaded])

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  )
}

// Scale reveal for dashboard preview
export function ScaleReveal({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  const { isLoaded } = useLoadingState()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isLoaded && ref.current) {
      gsap.fromTo(ref.current,
        { opacity: 0, scale: 0.9, y: 60 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2, delay: 0.3, ease: 'power3.out' }
      )
    }
  }, [isLoaded])

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  )
}

// Staggered reveal for multiple items
export function StaggerReveal({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const { isLoaded } = useLoadingState()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isLoaded && ref.current) {
      gsap.fromTo(ref.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
      )
    }
  }, [isLoaded])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export function StaggerItem({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return <div className={className}>{children}</div>
}

export default GSAPLoader
