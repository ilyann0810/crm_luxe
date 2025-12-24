'use client'

import {
  Hotel,
  Utensils,
  Sparkles,
  Car,
  Clock,
  Gift,
  ShoppingBag,
  Calendar,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@/components/ui'
import { formatCurrency, formatDate, formatRelativeTime } from '@/lib/utils'
import type { TimelineEvent } from '@/types'
import { ProductCategory } from '@/types'

interface PurchaseTimelineProps {
  events: TimelineEvent[]
}

const categoryIcons: Record<string, React.ReactNode> = {
  ROOM_UPGRADE: <Hotel className="w-4 h-4" />,
  SPA: <Sparkles className="w-4 h-4" />,
  DINING: <Utensils className="w-4 h-4" />,
  TRANSPORTATION: <Car className="w-4 h-4" />,
  LATE_CHECKOUT: <Clock className="w-4 h-4" />,
  EARLY_CHECKIN: <Clock className="w-4 h-4" />,
  EXPERIENCE: <Gift className="w-4 h-4" />,
  PACKAGE: <Gift className="w-4 h-4" />,
  AMENITY: <ShoppingBag className="w-4 h-4" />,
  stay: <Calendar className="w-4 h-4" />,
}

const categoryColors: Record<string, string> = {
  ROOM_UPGRADE: 'bg-navy-500',
  SPA: 'bg-pink-500',
  DINING: 'bg-orange-500',
  TRANSPORTATION: 'bg-blue-500',
  LATE_CHECKOUT: 'bg-purple-500',
  EARLY_CHECKIN: 'bg-indigo-500',
  EXPERIENCE: 'bg-green-500',
  PACKAGE: 'bg-primary-500',
  AMENITY: 'bg-teal-500',
  stay: 'bg-neutral-700',
}

export function PurchaseTimeline({ events }: PurchaseTimelineProps) {
  // Group events by stay/date
  const groupedEvents = groupEventsByStay(events)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-navy-500" />
          Purchase Timeline
        </CardTitle>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <div className="text-center py-8 text-neutral-500">
            No purchase history yet
          </div>
        ) : (
          <div className="relative">
            {groupedEvents.map((group, groupIndex) => (
              <div key={group.stayId || groupIndex} className="mb-8 last:mb-0">
                {/* Stay header */}
                {group.stayDate && (
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-px flex-1 bg-neutral-200" />
                    <Badge variant="secondary" className="text-xs">
                      {formatDate(group.stayDate)} · {group.nights} nights
                    </Badge>
                    <div className="h-px flex-1 bg-neutral-200" />
                  </div>
                )}

                {/* Events in this stay */}
                <div className="space-y-4">
                  {group.events.map((event, eventIndex) => (
                    <TimelineItem
                      key={event.id}
                      event={event}
                      isLast={eventIndex === group.events.length - 1}
                    />
                  ))}
                </div>

                {/* Stay total */}
                {group.total > 0 && (
                  <div className="mt-4 pt-3 border-t border-neutral-100 flex justify-between text-sm">
                    <span className="text-neutral-500">Stay Total</span>
                    <span className="font-semibold text-neutral-900">
                      {formatCurrency(group.total)}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function TimelineItem({
  event,
  isLast,
}: {
  event: TimelineEvent
  isLast: boolean
}) {
  const category = (event.metadata?.category as string) || event.type
  const icon = categoryIcons[category] || <ShoppingBag className="w-4 h-4" />
  const color = categoryColors[category] || 'bg-neutral-500'

  return (
    <div className="relative flex gap-4">
      {/* Timeline connector */}
      {!isLast && (
        <div className="absolute left-[15px] top-8 w-0.5 h-[calc(100%+1rem)] bg-neutral-200" />
      )}

      {/* Icon */}
      <div
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${color} text-white shadow-sm`}
      >
        {icon}
      </div>

      {/* Content */}
      <div className="flex-1 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-medium text-neutral-900">{event.title}</p>
            <p className="text-sm text-neutral-500">{event.description}</p>
          </div>
          {event.amount !== undefined && event.amount > 0 && (
            <span className="font-semibold text-neutral-900 whitespace-nowrap">
              {formatCurrency(event.amount)}
            </span>
          )}
        </div>
        <p className="text-xs text-neutral-400 mt-1">
          {formatRelativeTime(event.date)}
        </p>
      </div>
    </div>
  )
}

// Helper to group events by stay
interface EventGroup {
  stayId: string | null
  stayDate: Date | null
  nights: number
  events: TimelineEvent[]
  total: number
}

function groupEventsByStay(events: TimelineEvent[]): EventGroup[] {
  const groups: Map<string, EventGroup> = new Map()
  const noStayGroup: EventGroup = {
    stayId: null,
    stayDate: null,
    nights: 0,
    events: [],
    total: 0,
  }

  // Sort events by date (newest first)
  const sortedEvents = [...events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  for (const event of sortedEvents) {
    const stayId = event.metadata?.reservationId as string | undefined

    if (stayId) {
      if (!groups.has(stayId)) {
        groups.set(stayId, {
          stayId,
          stayDate: event.metadata?.checkIn
            ? new Date(event.metadata.checkIn as string)
            : new Date(event.date),
          nights: (event.metadata?.nights as number) || 1,
          events: [],
          total: 0,
        })
      }

      const group = groups.get(stayId)!
      group.events.push(event)
      group.total += event.amount || 0
    } else {
      noStayGroup.events.push(event)
      noStayGroup.total += event.amount || 0
    }
  }

  // Convert to array and sort by date
  const result = Array.from(groups.values()).sort(
    (a, b) => (b.stayDate?.getTime() || 0) - (a.stayDate?.getTime() || 0)
  )

  // Add events without stays at the end
  if (noStayGroup.events.length > 0) {
    result.push(noStayGroup)
  }

  return result
}
