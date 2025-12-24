'use client'

import { useParams } from 'next/navigation'
import { ArrowLeft, MoreHorizontal, Mail, Phone, Edit } from 'lucide-react'
import Link from 'next/link'
import { Button, Tabs, TabsList, TabsTrigger, TabsContent, Skeleton } from '@/components/ui'
import {
  GuestProfileCard,
  PurchaseTimeline,
  UpsellRecommendations,
  UpcomingStayBanner,
} from '@/components/guests'
import { mockGuest360, mockUpsellRecommendations } from '@/lib/mock-data'

// In production, this would use useGuest360 hook with React Query
// For now, we use mock data to demonstrate the UI

export default function GuestDetailPage() {
  const params = useParams()
  const guestId = params.id as string

  // Mock loading state - in production use useGuest360(guestId)
  const isLoading = false
  const guest = mockGuest360
  const upsells = mockUpsellRecommendations

  if (isLoading) {
    return <GuestDetailSkeleton />
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link
            href="/guests"
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-neutral-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-display font-semibold text-neutral-900">
              Guest Profile
            </h1>
            <p className="text-sm text-neutral-500">
              360° view of {guest.profile.fullName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Mail className="w-4 h-4 mr-2" />
            Email
          </Button>
          <Button variant="outline" size="sm">
            <Phone className="w-4 h-4 mr-2" />
            Call
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Upcoming stay banner */}
      <div className="mb-6">
        <UpcomingStayBanner stay={guest.upcomingStay} />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Profile */}
        <div className="lg:col-span-1">
          <GuestProfileCard
            profile={guest.profile}
            stats={guest.stats}
            tags={guest.tags}
          />
        </div>

        {/* Right column - Timeline and Upsells */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="upsells" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="upsells">Smart Upsells</TabsTrigger>
              <TabsTrigger value="history">Purchase History</TabsTrigger>
              <TabsTrigger value="preferences">Preferences</TabsTrigger>
              <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>

            <TabsContent value="upsells">
              <UpsellRecommendations
                guestId={guestId}
                recommendations={upsells}
              />
            </TabsContent>

            <TabsContent value="history">
              <PurchaseTimeline events={guest.timeline} />
            </TabsContent>

            <TabsContent value="preferences">
              <PreferencesPanel preferences={guest.preferences} />
            </TabsContent>

            <TabsContent value="notes">
              <NotesPanel guestId={guestId} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

// Preferences Panel
function PreferencesPanel({
  preferences,
}: {
  preferences: typeof mockGuest360.preferences
}) {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6 space-y-6">
      <div>
        <h3 className="font-semibold text-neutral-900 mb-3">Room Preferences</h3>
        <div className="flex flex-wrap gap-2">
          {preferences.roomPreferences.map((pref, i) => (
            <span
              key={i}
              className="px-3 py-1.5 bg-neutral-100 text-neutral-700 rounded-lg text-sm"
            >
              {pref}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-neutral-900 mb-3">Interests</h3>
        <div className="flex flex-wrap gap-2">
          {preferences.interests.map((interest, i) => (
            <span
              key={i}
              className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-sm"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      {preferences.dietaryRestrictions.length > 0 && (
        <div>
          <h3 className="font-semibold text-neutral-900 mb-3">
            Dietary Restrictions
          </h3>
          <div className="flex flex-wrap gap-2">
            {preferences.dietaryRestrictions.map((diet, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-warning-50 text-warning-700 rounded-lg text-sm"
              >
                {diet}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-semibold text-neutral-900 mb-3">Special Requests</h3>
        <ul className="space-y-2 text-sm text-neutral-600">
          {preferences.specialRequests.map((request, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 mt-2 rounded-full bg-neutral-400" />
              {request}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-neutral-900 mb-3">
          Communication Preference
        </h3>
        <p className="text-sm text-neutral-600 capitalize">
          {preferences.communicationPreference}
        </p>
      </div>
    </div>
  )
}

// Notes Panel (placeholder)
function NotesPanel({ guestId }: { guestId: string }) {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6">
      <div className="text-center py-8 text-neutral-500">
        <p className="mb-4">No notes yet</p>
        <Button variant="outline" size="sm">
          Add First Note
        </Button>
      </div>
    </div>
  )
}

// Loading skeleton
function GuestDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <div>
          <Skeleton className="w-48 h-7 mb-2" />
          <Skeleton className="w-32 h-4" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Skeleton className="h-96 rounded-xl" />
        </div>
        <div className="lg:col-span-2">
          <Skeleton className="h-12 w-80 mb-4" />
          <Skeleton className="h-[500px] rounded-xl" />
        </div>
      </div>
    </div>
  )
}
