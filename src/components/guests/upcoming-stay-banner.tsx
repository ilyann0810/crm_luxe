'use client'

import { Calendar, ArrowRight, Bed, Clock } from 'lucide-react'
import { Card, Badge, Button } from '@/components/ui'
import { formatDate, cn } from '@/lib/utils'
import type { UpcomingStay } from '@/types'

interface UpcomingStayBannerProps {
  stay: UpcomingStay | null
}

export function UpcomingStayBanner({ stay }: UpcomingStayBannerProps) {
  if (!stay) return null

  const isToday = isCheckInToday(new Date(stay.checkIn))
  const daysUntil = getDaysUntilCheckIn(new Date(stay.checkIn))

  return (
    <Card
      className={cn(
        'border-l-4 overflow-hidden',
        isToday
          ? 'border-l-success-500 bg-success-50'
          : 'border-l-primary-500 bg-primary-50'
      )}
    >
      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'p-2 rounded-lg',
              isToday ? 'bg-success-100' : 'bg-primary-100'
            )}
          >
            <Calendar
              className={cn(
                'w-6 h-6',
                isToday ? 'text-success-600' : 'text-primary-600'
              )}
            />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-neutral-900">
                {isToday ? 'Checking In Today!' : 'Upcoming Stay'}
              </h3>
              {isToday ? (
                <Badge variant="success">Today</Badge>
              ) : (
                <Badge variant="primary">In {daysUntil} days</Badge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(stay.checkIn)}
                <ArrowRight className="w-3 h-3 mx-1" />
                {formatDate(stay.checkOut)}
              </span>
              <span className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                {stay.roomType}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {stay.nights} nights
              </span>
            </div>

            <div className="text-xs text-neutral-500 mt-1">
              Confirmation: #{stay.confirmationNo}
            </div>
          </div>
        </div>

        <Button size="sm" variant={isToday ? 'default' : 'outline'}>
          View Reservation
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </Card>
  )
}

function isCheckInToday(checkIn: Date): boolean {
  const today = new Date()
  return (
    checkIn.getDate() === today.getDate() &&
    checkIn.getMonth() === today.getMonth() &&
    checkIn.getFullYear() === today.getFullYear()
  )
}

function getDaysUntilCheckIn(checkIn: Date): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  checkIn.setHours(0, 0, 0, 0)
  const diffMs = checkIn.getTime() - today.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}
