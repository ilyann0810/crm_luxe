import { NextRequest, NextResponse } from 'next/server'
import { mockGuest360, mockUpsellRecommendations } from '@/lib/mock-data'

// GET /api/guests/[id]/360
// Returns complete 360 view of a guest
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const guestId = params.id

  // In production, this would fetch from the database using Prisma
  // For now, return mock data

  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))

    // Return mock data with the requested ID
    const guest360 = {
      ...mockGuest360,
      profile: {
        ...mockGuest360.profile,
        id: guestId,
      },
      upsellRecommendations: mockUpsellRecommendations,
    }

    return NextResponse.json(guest360)
  } catch (error) {
    console.error('Error fetching guest 360 view:', error)
    return NextResponse.json(
      { error: 'Failed to fetch guest data' },
      { status: 500 }
    )
  }
}
