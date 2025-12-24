'use client'

import React, { useEffect, useRef, useState, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface InfiniteScrollProps {
  children: ReactNode
  direction?: 'left' | 'right'
  speed?: 'slow' | 'normal' | 'fast'
  pauseOnHover?: boolean
  className?: string
}

export default function InfiniteScroll({
  children,
  direction = 'left',
  speed = 'normal',
  pauseOnHover = true,
  className = ''
}: InfiniteScrollProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [start, setStart] = useState(false)

  useEffect(() => {
    if (scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children)

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true)
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem)
        }
      })

      setStart(true)
    }
  }, [])

  const getDuration = () => {
    if (speed === 'fast') return '20s'
    if (speed === 'normal') return '40s'
    return '60s'
  }

  return (
    <div
      className={cn(
        'relative z-20 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]',
        className
      )}
    >
      <div
        ref={scrollerRef}
        className={cn(
          'flex min-w-full shrink-0 gap-8 py-4 w-max flex-nowrap',
          pauseOnHover && 'hover:[animation-play-state:paused]'
        )}
        style={{
          animation: start
            ? `scroll ${getDuration()} ${direction === 'left' ? 'normal' : 'reverse'} linear infinite`
            : 'none'
        }}
      >
        {children}
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes scroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(calc(-50% - 1rem));
            }
          }
        `
      }} />
    </div>
  )
}
