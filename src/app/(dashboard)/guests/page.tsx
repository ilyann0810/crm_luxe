'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Filter,
  Plus,
  ArrowRight,
  Crown,
  MoreHorizontal,
} from 'lucide-react'
import {
  Button,
  Input,
  Card,
  Badge,
  Avatar,
  AvatarFallback,
} from '@/components/ui'
import { formatCurrency, getInitials, cn } from '@/lib/utils'
import { mockArrivals } from '@/lib/mock-data'
import { GuestTier } from '@/types'

export default function GuestsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  // Mock guests data - extend arrivals for demo
  const guests = [
    ...mockArrivals,
    {
      id: 'guest-005',
      name: 'Sophie Laurent',
      email: 'sophie.laurent@email.com',
      tier: GuestTier.GOLD,
      checkIn: new Date('2024-11-22'),
      roomType: 'Deluxe Suite',
      roomNumber: '405',
      nights: 3,
      totalSpend: 12400,
      previousStays: 7,
      tags: ['Spa Lover', 'Wine Enthusiast'],
      isVip: false,
      hasUpsellOpportunity: true,
    },
    {
      id: 'guest-006',
      name: 'Robert Kim',
      email: 'r.kim@corp.com',
      tier: GuestTier.SILVER,
      checkIn: new Date('2024-11-23'),
      roomType: 'Business Room',
      roomNumber: '212',
      nights: 2,
      totalSpend: 4200,
      previousStays: 3,
      tags: ['Business', 'Early Riser'],
      isVip: false,
      hasUpsellOpportunity: false,
    },
  ]

  const filteredGuests = guests.filter(
    guest =>
      guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-semibold text-neutral-900">
            Guests
          </h1>
          <p className="text-sm text-neutral-500">
            Manage and view all guest profiles
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Guest
        </Button>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Guests grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGuests.map(guest => (
          <GuestCard key={guest.id} guest={guest} />
        ))}
      </div>

      {filteredGuests.length === 0 && (
        <div className="text-center py-12 text-neutral-500">
          No guests found matching your search.
        </div>
      )}
    </div>
  )
}

function GuestCard({ guest }: { guest: (typeof mockArrivals)[0] }) {
  const tierVariant = guest.tier.toLowerCase() as
    | 'standard'
    | 'silver'
    | 'gold'
    | 'platinum'
    | 'diamond'

  const isHighValue =
    guest.tier === GuestTier.PLATINUM ||
    guest.tier === GuestTier.DIAMOND ||
    guest.isVip

  return (
    <Card className="p-4 hover:shadow-soft transition-shadow">
      <div className="flex items-start gap-4">
        <Avatar className="h-12 w-12">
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

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-neutral-900 truncate">
              {guest.name}
            </h3>
            {guest.isVip && (
              <Crown className="w-4 h-4 text-primary-500 shrink-0" />
            )}
          </div>
          <p className="text-sm text-neutral-500 truncate mb-2">
            {guest.email}
          </p>

          <div className="flex items-center gap-2 mb-3">
            <Badge variant={tierVariant} className="text-xs">
              {guest.tier}
            </Badge>
            <span className="text-xs text-neutral-400">
              {guest.previousStays} stays
            </span>
          </div>

          <div className="flex flex-wrap gap-1">
            {guest.tags.slice(0, 2).map((tag, i) => (
              <span
                key={i}
                className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span className="text-sm font-semibold text-neutral-900">
            {formatCurrency(guest.totalSpend)}
          </span>
          <Link href={`/guests/${guest.id}`}>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  )
}
