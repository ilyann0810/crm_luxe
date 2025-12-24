'use client'

import Link from 'next/link'
import {
  Calendar,
  Crown,
  ArrowRight,
  Sparkles,
  Bed,
  Clock,
  ChevronRight,
} from 'lucide-react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Avatar,
  AvatarFallback,
  Button,
} from '@/components/ui'
import { formatCurrency, getInitials, cn } from '@/lib/utils'
import { mockArrivals } from '@/lib/mock-data'
import type { ArrivalGuest } from '@/types'
import { GuestTier } from '@/types'

export function ArrivalsWidget() {
  const arrivals = mockArrivals

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-navy-500" />
          Today's Arrivals
        </CardTitle>
        <Link href="/reservations?filter=arrivals">
          <Button variant="ghost" size="sm" className="text-neutral-500">
            View All
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {arrivals.map(guest => (
            <ArrivalCard key={guest.id} guest={guest} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ArrivalCard({ guest }: { guest: ArrivalGuest }) {
  const isHighValue =
    guest.tier === GuestTier.PLATINUM ||
    guest.tier === GuestTier.DIAMOND ||
    guest.isVip

  const tierVariant = guest.tier.toLowerCase() as
    | 'standard'
    | 'silver'
    | 'gold'
    | 'platinum'
    | 'diamond'

  return (
    <Link href={`/guests/${guest.id}`}>
      <div
        className={cn(
          'group relative p-4 rounded-xl border transition-all cursor-pointer',
          'hover:shadow-soft hover:border-primary-200',
          isHighValue
            ? 'bg-gradient-to-r from-primary-50/50 to-transparent border-primary-100'
            : 'bg-white border-neutral-200'
        )}
      >
        {/* VIP indicator */}
        {guest.isVip && (
          <div className="absolute -top-2 -right-2">
            <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center shadow-sm">
              <Crown className="w-3 h-3 text-white" />
            </div>
          </div>
        )}

        <div className="flex items-start gap-4">
          {/* Avatar */}
          <Avatar className="h-12 w-12 shrink-0">
            <AvatarFallback
              className={cn(
                isHighValue
                  ? 'bg-gradient-to-br from-primary-100 to-primary-200 text-primary-700'
                  : 'bg-neutral-100 text-neutral-600'
              )}
            >
              {getInitials(guest.name)}
            </AvatarFallback>
          </Avatar>

          {/* Guest info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-neutral-900 truncate">
                {guest.name}
              </h4>
              <Badge variant={tierVariant} className="text-xs shrink-0">
                {guest.tier}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500">
              <span className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5" />
                {guest.roomType}
                {guest.roomNumber && ` · ${guest.roomNumber}`}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {guest.nights} nights
              </span>
            </div>

            {/* Tags */}
            {guest.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {guest.tags.slice(0, 3).map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600"
                  >
                    {tag}
                  </span>
                ))}
                {guest.tags.length > 3 && (
                  <span className="text-xs text-neutral-400">
                    +{guest.tags.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Right side stats */}
          <div className="text-right shrink-0">
            {guest.previousStays > 0 ? (
              <>
                <p className="text-sm font-semibold text-neutral-900">
                  {formatCurrency(guest.totalSpend)}
                </p>
                <p className="text-xs text-neutral-500">
                  {guest.previousStays} stays
                </p>
              </>
            ) : (
              <Badge variant="outline" className="text-xs">
                First Stay
              </Badge>
            )}

            {guest.hasUpsellOpportunity && (
              <div className="flex items-center gap-1 mt-2 text-xs text-primary-600">
                <Sparkles className="w-3.5 h-3.5" />
                Upsell ready
              </div>
            )}
          </div>

          {/* Arrow */}
          <ArrowRight className="w-5 h-5 text-neutral-300 group-hover:text-neutral-500 transition-colors shrink-0 self-center" />
        </div>
      </div>
    </Link>
  )
}
