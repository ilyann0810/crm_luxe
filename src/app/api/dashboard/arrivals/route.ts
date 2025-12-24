import { NextRequest, NextResponse } from 'next/server'
import { mockArrivals } from '@/lib/mock-data'

// GET /api/dashboard/arrivals?date=2024-12-19
// Returns arrivals for a specific date
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0]

  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 150))

    // In production, this would query the database for reservations
    // with checkIn date matching the requested date

    return NextResponse.json({
      date,
      arrivals: mockArrivals,
      total: mockArrivals.length,
    })
  } catch (error) {
    console.error('Error fetching arrivals:', error)
    return NextResponse.json(
      { error: 'Failed to fetch arrivals' },
      { status: 500 }
    )
  }
}
