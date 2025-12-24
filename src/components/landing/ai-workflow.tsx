'use client'

import { useEffect, useState, useRef } from 'react'
import {
  Users,
  Brain,
  Sparkles,
  Mail,
  MessageCircle,
  Target,
  BarChart3,
  Hotel,
  CreditCard,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NodeData {
  id: string
  icon: React.ReactNode
  label: string
  column: number
  row: number
  type: 'input' | 'process' | 'ai' | 'output'
}

const nodes: NodeData[] = [
  // Input nodes (column 0)
  { id: 'guests', icon: <Users className="w-4 h-4" />, label: 'Guests', column: 0, row: 0, type: 'input' },
  { id: 'reservations', icon: <Hotel className="w-4 h-4" />, label: 'Bookings', column: 0, row: 1, type: 'input' },
  { id: 'purchases', icon: <CreditCard className="w-4 h-4" />, label: 'Purchases', column: 0, row: 2, type: 'input' },

  // Central AI node (column 2)
  { id: 'ai-engine', icon: <Brain className="w-5 h-5" />, label: 'AI', column: 2, row: 1, type: 'ai' },

  // Processing nodes (column 3)
  { id: 'segmentation', icon: <Target className="w-4 h-4" />, label: 'Segments', column: 3, row: 0, type: 'process' },
  { id: 'recommendations', icon: <Sparkles className="w-4 h-4" />, label: 'Upsell', column: 3, row: 1, type: 'process' },
  { id: 'analytics', icon: <BarChart3 className="w-4 h-4" />, label: 'Analytics', column: 3, row: 2, type: 'process' },

  // Output nodes (column 4)
  { id: 'email', icon: <Mail className="w-4 h-4" />, label: 'Email', column: 4, row: 0, type: 'output' },
  { id: 'whatsapp', icon: <MessageCircle className="w-4 h-4" />, label: 'WhatsApp', column: 4, row: 2, type: 'output' },
]

interface Connection {
  from: string
  to: string
}

const connections: Connection[] = [
  { from: 'guests', to: 'ai-engine' },
  { from: 'reservations', to: 'ai-engine' },
  { from: 'purchases', to: 'ai-engine' },
  { from: 'ai-engine', to: 'segmentation' },
  { from: 'ai-engine', to: 'recommendations' },
  { from: 'ai-engine', to: 'analytics' },
  { from: 'segmentation', to: 'email' },
  { from: 'recommendations', to: 'email' },
  { from: 'recommendations', to: 'whatsapp' },
  { from: 'analytics', to: 'whatsapp' },
]

export function AIWorkflow() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 900, height: 320 })
  const [isVisible, setIsVisible] = useState(false)
  const [activeConnections, setActiveConnections] = useState<number>(0)

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setDimensions({ width: rect.width, height: 320 })
      }
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    const timer = setTimeout(() => setIsVisible(true), 100)

    const connectionTimer = setInterval(() => {
      setActiveConnections(prev => {
        if (prev < connections.length) return prev + 1
        clearInterval(connectionTimer)
        return prev
      })
    }, 150)

    return () => {
      window.removeEventListener('resize', updateDimensions)
      clearTimeout(timer)
      clearInterval(connectionTimer)
    }
  }, [])

  const getNodePosition = (node: NodeData) => {
    const { width, height } = dimensions
    const paddingLeft = 70
    const paddingRight = 70
    const paddingY = 50
    const usableWidth = width - paddingLeft - paddingRight
    const usableHeight = height - paddingY * 2

    // Column positions spread evenly
    const columnPositions = [0, 0.27, 0.5, 0.73, 1]
    const x = paddingLeft + columnPositions[node.column] * usableWidth

    const rowCounts: Record<number, number> = { 0: 3, 2: 1, 3: 3, 4: 2 }
    const rowCount = rowCounts[node.column] || 1
    const rowSpacing = usableHeight / (rowCount + 1)

    let y: number
    if (node.column === 2) {
      y = height / 2
    } else if (node.column === 4) {
      y = paddingY + (node.row === 0 ? 1 : 3) * (usableHeight / 4)
    } else if (node.column === 3) {
      y = paddingY + (node.row + 1) * rowSpacing
    } else {
      y = paddingY + (node.row + 1) * rowSpacing
    }

    return { x, y }
  }

  const getConnectionPath = (fromId: string, toId: string) => {
    const fromNode = nodes.find(n => n.id === fromId)
    const toNode = nodes.find(n => n.id === toId)
    if (!fromNode || !toNode) return ''

    const from = getNodePosition(fromNode)
    const to = getNodePosition(toNode)

    // Smaller offsets for compact nodes
    const fromOffset = fromNode.type === 'ai' ? 40 : 50
    const toOffset = toNode.type === 'ai' ? 40 : 50

    const startX = from.x + fromOffset
    const startY = from.y
    const endX = to.x - toOffset
    const endY = to.y

    const midX = (startX + endX) / 2

    return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[320px] bg-gradient-to-br from-slate-50/80 via-white to-slate-50/80 rounded-xl border border-neutral-200/60 overflow-hidden"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 opacity-30">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.5" fill="#cbd5e1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Subtle glow behind AI node */}
      <div
        className="absolute rounded-full bg-gradient-to-r from-primary-100/40 via-amber-100/40 to-primary-100/40 blur-2xl"
        style={{
          left: dimensions.width / 2 - 60,
          top: dimensions.height / 2 - 60,
          width: 120,
          height: 120,
        }}
      />

      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#c9a227" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        {connections.map((conn, index) => {
          const path = getConnectionPath(conn.from, conn.to)
          const isActive = index < activeConnections

          return (
            <g key={`${conn.from}-${conn.to}`}>
              {/* Base line */}
              <path
                d={path}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="1.5"
                className={cn(
                  'transition-opacity duration-300',
                  isActive ? 'opacity-100' : 'opacity-0'
                )}
              />

              {/* Animated accent line */}
              {isActive && (
                <path
                  d={path}
                  fill="none"
                  stroke="#c9a227"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  className="animate-flow"
                  style={{ opacity: 0.8 }}
                />
              )}

              {/* Moving dot */}
              {isActive && (
                <circle r="3" fill="#c9a227" style={{ opacity: 0.9 }}>
                  <animateMotion dur="3s" repeatCount="indefinite" path={path} />
                </circle>
              )}
            </g>
          )
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, index) => {
        const pos = getNodePosition(node)

        return (
          <div
            key={node.id}
            className={cn(
              'absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500',
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            )}
            style={{
              left: pos.x,
              top: pos.y,
              zIndex: node.type === 'ai' ? 20 : 10,
              transitionDelay: `${index * 80}ms`,
            }}
          >
            <WorkflowNode node={node} />
          </div>
        )
      })}

      {/* Minimal legend */}
      <div className="absolute bottom-3 left-3 flex items-center gap-4 text-[10px] text-neutral-400">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-sm bg-navy-100 border border-navy-200" />
          <span>Data</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-gradient-to-br from-navy-500 to-primary-500" />
          <span>AI</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-sm bg-primary-50 border border-primary-200" />
          <span>Output</span>
        </div>
      </div>
    </div>
  )
}

function WorkflowNode({ node }: { node: NodeData }) {
  const typeStyles = {
    input: 'bg-white border border-navy-200/60 text-navy-600 shadow-sm',
    process: 'bg-white border border-neutral-200/60 text-neutral-600 shadow-sm',
    ai: 'bg-gradient-to-br from-navy-600 to-navy-700 border border-navy-500 text-white shadow-lg',
    output: 'bg-white border border-primary-200/60 text-primary-600 shadow-sm',
  }

  const iconBgStyles = {
    input: 'bg-navy-50',
    process: 'bg-neutral-50',
    ai: 'bg-white/15',
    output: 'bg-primary-50',
  }

  if (node.type === 'ai') {
    return (
      <div className="relative">
        {/* Subtle pulse */}
        <div
          className="absolute inset-0 rounded-full bg-primary-400/10 animate-ping"
          style={{ animationDuration: '3s' }}
        />

        <div
          className={cn(
            'relative flex flex-col items-center justify-center w-[72px] h-[72px] rounded-full',
            typeStyles[node.type]
          )}
        >
          <div className={cn('p-1.5 rounded-full', iconBgStyles[node.type])}>
            {node.icon}
          </div>
          <span className="text-[10px] font-semibold mt-0.5">{node.label}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-lg transition-all',
        typeStyles[node.type]
      )}
    >
      <div className={cn('p-1.5 rounded', iconBgStyles[node.type])}>
        {node.icon}
      </div>
      <span className="text-xs font-medium whitespace-nowrap">{node.label}</span>
    </div>
  )
}
