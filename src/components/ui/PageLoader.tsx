'use client'

import { useEffect, useState, createContext, useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Context to share loading state with child components
const LoadingContext = createContext({ isLoaded: false })

// Animated SVG Logo Component with draw-in effect
function AnimatedLoaderLogo({ size = 80 }: { size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Pulsing glow behind logo */}
      <motion.div
        className="absolute -inset-4 rounded-2xl bg-primary-500/20 blur-2xl"
        animate={{
          scale: [0.8, 1.2, 0.8],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Main SVG */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full"
        style={{ filter: 'drop-shadow(0 0 20px rgba(201, 162, 39, 0.4))' }}
      >
        <defs>
          <linearGradient id="loaderBgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#c9a227" />
            <stop offset="100%" stopColor="#a78b1a" />
          </linearGradient>
          <linearGradient id="loaderStrokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#c9a227" />
          </linearGradient>
        </defs>

        {/* Background rounded square - scales in */}
        <motion.rect
          x="5"
          y="5"
          width="90"
          height="90"
          rx="18"
          fill="url(#loaderBgGradient)"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'backOut' }}
        />

        {/* Animated border that draws itself */}
        <motion.rect
          x="5"
          y="5"
          width="90"
          height="90"
          rx="18"
          fill="none"
          stroke="url(#loaderStrokeGradient)"
          strokeWidth="2"
          strokeDasharray="360"
          initial={{ strokeDashoffset: 360 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
        />

        {/* The "L" letter - draws in with path animation */}
        <motion.path
          d="M 35 22 L 35 78 L 68 78"
          stroke="#000"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 0.8, ease: 'easeOut', delay: 0.3 },
            opacity: { duration: 0.2, delay: 0.3 },
          }}
        />

        {/* Sparkle particles */}
        {[
          { cx: 15, cy: 15, delay: 0.8 },
          { cx: 85, cy: 15, delay: 1.0 },
          { cx: 85, cy: 85, delay: 1.2 },
          { cx: 15, cy: 85, delay: 1.4 },
        ].map((sparkle, i) => (
          <motion.circle
            key={i}
            cx={sparkle.cx}
            cy={sparkle.cy}
            r="4"
            fill="#fef08a"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 0.8,
              delay: sparkle.delay,
              repeat: Infinity,
              repeatDelay: 1.5,
            }}
          />
        ))}
      </svg>
    </div>
  )
}

export const useLoadingState = () => useContext(LoadingContext)

interface PageLoaderProps {
  children: React.ReactNode
  minimumLoadTime?: number
}

export function PageLoader({ children, minimumLoadTime = 2000 }: PageLoaderProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Start progress immediately
    const startTime = Date.now()

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const targetProgress = Math.min(95, (elapsed / minimumLoadTime) * 100)
      setProgress(prev => Math.max(prev, targetProgress))
    }, 30)

    // Complete after minimum time
    const timer = setTimeout(() => {
      setProgress(100)
      setTimeout(() => {
        setIsLoading(false)
        setTimeout(() => setIsLoaded(true), 100)
      }, 400)
    }, minimumLoadTime)

    return () => {
      clearInterval(progressInterval)
      clearTimeout(timer)
    }
  }, [minimumLoadTime])

  return (
    <LoadingContext.Provider value={{ isLoaded }}>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.05,
              filter: 'blur(10px)'
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-neutral-950"
          >
            {/* Animated background - instant with Tailwind */}
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="absolute inset-0 animate-loader-pulse-glow"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, rgba(201, 162, 39, 0.15) 0%, transparent 50%)',
                }}
              />
              {/* Particle effect */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-primary-500/40 animate-loader-float"
                  style={{
                    left: `${20 + i * 12}%`,
                    top: '50%',
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>

            {/* Main loader content */}
            <div className="relative flex flex-col items-center gap-8">
              {/* Logo with animated rings */}
              <div className="relative">
                {/* Outer rotating ring */}
                <div className="absolute -inset-8 rounded-full border border-primary-500/20 animate-loader-spin" />

                {/* Middle ring with orbiting dots */}
                <div className="absolute -inset-12 animate-loader-spin-reverse">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 rounded-full bg-primary-500"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${i * 45}deg) translateX(52px) translateY(-50%)`,
                      }}
                      animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [0.5, 1.2, 0.5],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.12,
                        ease: 'easeInOut',
                      }}
                    />
                  ))}
                </div>

                {/* Animated SVG Logo */}
                <AnimatedLoaderLogo size={80} />
              </div>

              {/* Brand name - animated letter reveal */}
              <div className="flex items-center gap-0.5">
                {['L', 'u', 'x', 'e', 'C', 'R', 'M'].map((letter, i) => (
                  <motion.span
                    key={i}
                    className={`text-2xl font-display font-bold ${
                      i >= 4 ? 'text-primary-500' : 'text-white'
                    }`}
                    initial={{ opacity: 0, y: 20, scale: 0.5 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.5 + i * 0.08,
                      ease: 'backOut',
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              {/* Progress bar */}
              <div className="w-48 h-0.5 bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              {/* Loading text */}
              <p className="text-xs text-neutral-500 tracking-wider uppercase">
                <span className="animate-loader-text-pulse inline-block">
                  Loading experience
                </span>
              </p>
            </div>

            {/* Corner accents - instant */}
            {[
              'top-6 left-6 border-l border-t',
              'top-6 right-6 border-r border-t',
              'bottom-6 left-6 border-l border-b',
              'bottom-6 right-6 border-r border-b',
            ].map((pos, i) => (
              <div
                key={i}
                className={`absolute w-12 h-12 ${pos} border-primary-500/20`}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page content with reveal animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: isLoading ? 0 : 1,
        }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </LoadingContext.Provider>
  )
}

// Hero reveal animation wrapper
export function HeroReveal({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  const { isLoaded } = useLoadingState()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// Staggered reveal for multiple items
export function StaggerReveal({
  children,
  className = '',
  staggerDelay = 0.1,
  baseDelay = 0.2
}: {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  baseDelay?: number
}) {
  const { isLoaded } = useLoadingState()

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate={isLoaded ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: baseDelay,
          }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
        }
      }}
    >
      {children}
    </motion.div>
  )
}

// Scale reveal for dashboard preview
export function ScaleReveal({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  const { isLoaded } = useLoadingState()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={isLoaded ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 40 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default PageLoader
