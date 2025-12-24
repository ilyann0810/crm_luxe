'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Guest360View, GuestWithRelations, UpsellRecommendation, SearchResult } from '@/types'

// ============================================================================
// Query Keys
// ============================================================================

export const guestKeys = {
  all: ['guests'] as const,
  lists: () => [...guestKeys.all, 'list'] as const,
  list: (filters: string) => [...guestKeys.lists(), { filters }] as const,
  details: () => [...guestKeys.all, 'detail'] as const,
  detail: (id: string) => [...guestKeys.details(), id] as const,
  view360: (id: string) => [...guestKeys.all, '360', id] as const,
  upsells: (id: string) => [...guestKeys.all, 'upsells', id] as const,
  search: (query: string) => [...guestKeys.all, 'search', query] as const,
  arrivals: (date: string) => [...guestKeys.all, 'arrivals', date] as const,
}

// ============================================================================
// API Functions
// ============================================================================

async function fetchGuest360(guestId: string): Promise<Guest360View> {
  const response = await fetch(`/api/guests/${guestId}/360`)
  if (!response.ok) {
    throw new Error('Failed to fetch guest data')
  }
  return response.json()
}

async function fetchGuestUpsells(guestId: string): Promise<UpsellRecommendation[]> {
  const response = await fetch(`/api/guests/${guestId}/upsells`)
  if (!response.ok) {
    throw new Error('Failed to fetch upsell recommendations')
  }
  return response.json()
}

async function searchGuests(query: string): Promise<SearchResult[]> {
  const response = await fetch(`/api/guests/search?q=${encodeURIComponent(query)}`)
  if (!response.ok) {
    throw new Error('Search failed')
  }
  return response.json()
}

async function sendUpsellOffer(data: {
  guestId: string
  productId: string
  channel: 'EMAIL' | 'WHATSAPP' | 'SMS'
  discountPercent?: number
}): Promise<{ success: boolean; offerId: string }> {
  const response = await fetch('/api/upsells/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) {
    throw new Error('Failed to send offer')
  }
  return response.json()
}

// ============================================================================
// Hooks
// ============================================================================

/**
 * Fetch complete 360 view of a guest
 */
export function useGuest360(guestId: string) {
  return useQuery({
    queryKey: guestKeys.view360(guestId),
    queryFn: () => fetchGuest360(guestId),
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: !!guestId,
  })
}

/**
 * Fetch upsell recommendations for a guest
 */
export function useGuestUpsells(guestId: string) {
  return useQuery({
    queryKey: guestKeys.upsells(guestId),
    queryFn: () => fetchGuestUpsells(guestId),
    staleTime: 1000 * 60 * 10, // 10 minutes
    enabled: !!guestId,
  })
}

/**
 * Search guests by name, email, or reservation ID
 */
export function useGuestSearch(query: string) {
  return useQuery({
    queryKey: guestKeys.search(query),
    queryFn: () => searchGuests(query),
    enabled: query.length >= 2,
    staleTime: 1000 * 30, // 30 seconds
  })
}

/**
 * Send an upsell offer to a guest
 */
export function useSendUpsellOffer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: sendUpsellOffer,
    onSuccess: (_, variables) => {
      // Invalidate guest upsells to refresh the list
      queryClient.invalidateQueries({
        queryKey: guestKeys.upsells(variables.guestId),
      })
    },
  })
}

/**
 * Fetch today's arrivals
 */
export function useArrivals(date: string) {
  return useQuery({
    queryKey: guestKeys.arrivals(date),
    queryFn: async () => {
      const response = await fetch(`/api/dashboard/arrivals?date=${date}`)
      if (!response.ok) throw new Error('Failed to fetch arrivals')
      return response.json()
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  })
}
