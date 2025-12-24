import { NextRequest, NextResponse } from 'next/server'
import type { SearchResult } from '@/types'

// GET /api/guests/search?q=query
// Global search for guests and reservations
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('q')?.toLowerCase() || ''

  if (query.length < 2) {
    return NextResponse.json([])
  }

  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100))

    // Mock search results - in production, this would search the database
    const mockResults: SearchResult[] = [
      {
        type: 'guest',
        id: 'guest-001',
        title: 'Alexander Thompson',
        subtitle: 'alexander.thompson@email.com',
        metadata: { tier: 'PLATINUM', stays: '12' },
      },
      {
        type: 'guest',
        id: 'guest-002',
        title: 'Emily Chen',
        subtitle: 'emily.chen@email.com',
        metadata: { tier: 'GOLD', stays: '5' },
      },
      {
        type: 'reservation',
        id: 'res-001',
        title: 'LX2024120001',
        subtitle: 'Alexander Thompson - Dec 20-24, 2024',
        metadata: { status: 'CONFIRMED', room: 'Presidential Suite' },
      },
      {
        type: 'guest',
        id: 'guest-003',
        title: 'Michael Williams',
        subtitle: 'm.williams@email.com',
        metadata: { tier: 'STANDARD', stays: '0' },
      },
      {
        type: 'reservation',
        id: 'res-002',
        title: 'LX2024120002',
        subtitle: 'Emily Chen - Dec 21-23, 2024',
        metadata: { status: 'CONFIRMED', room: 'Ocean View Suite' },
      },
    ]

    // Filter results based on query
    const filteredResults = mockResults.filter(
      result =>
        result.title.toLowerCase().includes(query) ||
        result.subtitle.toLowerCase().includes(query)
    )

    return NextResponse.json(filteredResults.slice(0, 10))
  } catch (error) {
    console.error('Error searching:', error)
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    )
  }
}
