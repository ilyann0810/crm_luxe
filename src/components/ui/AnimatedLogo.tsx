'use client'

import { motion } from 'framer-motion'

interface AnimatedLogoProps {
  size?: number
  className?: string
}

export function AnimatedLogo({ size = 64, className = '' }: AnimatedLogoProps) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-xl bg-primary-500/30 blur-xl"
        animate={{
          scale: [0.8, 1.2, 0.8],
          opacity: [0.3, 0.6, 0.3],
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
      >
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#c9a227" />
            <stop offset="100%" stopColor="#a78b1a" />
          </linearGradient>
          <linearGradient id="strokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#c9a227" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background rounded square */}
        <motion.rect
          x="5"
          y="5"
          width="90"
          height="90"
          rx="16"
          fill="url(#logoGradient)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'backOut' }}
        />

        {/* Animated border */}
        <motion.rect
          x="5"
          y="5"
          width="90"
          height="90"
          rx="16"
          fill="none"
          stroke="url(#strokeGradient)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.3 }}
        />

        {/* The "L" letter - drawn with path animation */}
        <motion.path
          d="M 35 25 L 35 75 L 65 75"
          stroke="#000"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 1, ease: 'easeInOut', delay: 0.2 },
            opacity: { duration: 0.3, delay: 0.2 },
          }}
        />

        {/* Sparkle effects */}
        {[
          { cx: 20, cy: 20, delay: 0.8 },
          { cx: 80, cy: 20, delay: 1.0 },
          { cx: 80, cy: 80, delay: 1.2 },
        ].map((sparkle, i) => (
          <motion.circle
            key={i}
            cx={sparkle.cx}
            cy={sparkle.cy}
            r="3"
            fill="#fef08a"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1,
              delay: sparkle.delay,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        ))}
      </svg>

      {/* Orbiting particles */}
      <div className="absolute inset-0">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-primary-300"
            style={{
              top: '50%',
              left: '50%',
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5,
            }}
          >
            <motion.div
              className="absolute w-1.5 h-1.5 rounded-full bg-primary-300"
              style={{
                transform: `translateX(${(size / 2) + 10 + i * 8}px) translateY(-50%)`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// Simpler version for the loader - instant appearance
export function LoaderLogo({ size = 64, className = '' }: AnimatedLogoProps) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Pulsing glow */}
      <div className="absolute inset-0 rounded-xl bg-primary-500/30 blur-xl animate-loader-glow" />

      {/* Main SVG */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-2xl"
      >
        <defs>
          <linearGradient id="loaderLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#c9a227" />
            <stop offset="100%" stopColor="#a78b1a" />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect
          x="5"
          y="5"
          width="90"
          height="90"
          rx="16"
          fill="url(#loaderLogoGradient)"
        />

        {/* The "L" letter */}
        <path
          d="M 35 25 L 35 75 L 65 75"
          stroke="#000"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  )
}

export default AnimatedLogo
