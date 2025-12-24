import { NextRequest, NextResponse } from 'next/server'
import { mockUpsellRecommendations } from '@/lib/mock-data'

// GET /api/guests/[id]/upsells
// Returns upsell recommendations for a guest
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const guestId = params.id

  // In production, this would:
  // 1. Fetch guest data and purchase history from DB
  // 2. Fetch available products and upsell rules
  // 3. Run the upsell engine to generate recommendations

  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150))

    // Return mock recommendations
    return NextResponse.json(mockUpsellRecommendations)
  } catch (error) {
    console.error('Error fetching upsell recommendations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch recommendations' },
      { status: 500 }
    )
  }
}
