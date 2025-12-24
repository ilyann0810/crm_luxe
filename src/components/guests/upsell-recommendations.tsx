'use client'

import { useState } from 'react'
import {
  Sparkles,
  Mail,
  MessageCircle,
  Percent,
  ArrowRight,
  CheckCircle,
  Loader2,
} from 'lucide-react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Badge,
} from '@/components/ui'
import { formatCurrency, cn } from '@/lib/utils'
import { useSendUpsellOffer } from '@/lib/hooks/use-guests'
import type { UpsellRecommendation } from '@/types'
import { ProductCategory } from '@/types'

interface UpsellRecommendationsProps {
  guestId: string
  recommendations: UpsellRecommendation[]
}

const categoryLabels: Record<ProductCategory, string> = {
  ROOM_UPGRADE: 'Room Upgrade',
  SPA: 'Spa & Wellness',
  DINING: 'Dining',
  EXPERIENCE: 'Experience',
  TRANSPORTATION: 'Transportation',
  LATE_CHECKOUT: 'Late Checkout',
  EARLY_CHECKIN: 'Early Check-in',
  AMENITY: 'Amenity',
  PACKAGE: 'Package',
  OTHER: 'Other',
}

export function UpsellRecommendations({
  guestId,
  recommendations,
}: UpsellRecommendationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary-500" />
          Smart Upsell Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        {recommendations.length === 0 ? (
          <div className="text-center py-8 text-neutral-500">
            <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No recommendations available</p>
            <p className="text-sm">Check back when the guest has more history</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <UpsellCard
                key={rec.id}
                guestId={guestId}
                recommendation={rec}
                rank={index + 1}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function UpsellCard({
  guestId,
  recommendation,
  rank,
}: {
  guestId: string
  recommendation: UpsellRecommendation
  rank: number
}) {
  const [sentVia, setSentVia] = useState<'EMAIL' | 'WHATSAPP' | null>(null)
  const { mutate: sendOffer, isPending } = useSendUpsellOffer()

  const handleSendOffer = (channel: 'EMAIL' | 'WHATSAPP') => {
    sendOffer(
      {
        guestId,
        productId: recommendation.productId,
        channel,
        discountPercent: recommendation.discountPercent ?? undefined,
      },
      {
        onSuccess: () => {
          setSentVia(channel)
        },
      }
    )
  }

  const confidencePercent = Math.round(recommendation.confidence * 100)
  const hasDiscount = recommendation.discountPercent && recommendation.discountPercent > 0

  return (
    <div
      className={cn(
        'relative p-4 rounded-xl border transition-all',
        'hover:shadow-soft hover:border-primary-200',
        sentVia ? 'bg-success-50 border-success-200' : 'bg-white border-neutral-200'
      )}
    >
      {/* Rank badge */}
      <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-navy-500 text-white text-xs font-bold flex items-center justify-center shadow">
        {rank}
      </div>

      <div className="flex gap-4">
        {/* Product image */}
        <div className="shrink-0 w-20 h-20 rounded-lg bg-neutral-100 overflow-hidden">
          {recommendation.productImage ? (
            <img
              src={recommendation.productImage}
              alt={recommendation.productName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-400">
              <Sparkles className="w-8 h-8" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold text-neutral-900 truncate">
                {recommendation.productName}
              </h4>
              <Badge variant="outline" className="text-xs mt-1">
                {categoryLabels[recommendation.category]}
              </Badge>
            </div>

            {/* Confidence indicator */}
            <div className="text-right shrink-0">
              <div className="text-xs text-neutral-500">Match</div>
              <div
                className={cn(
                  'text-sm font-semibold',
                  confidencePercent >= 80
                    ? 'text-success-600'
                    : confidencePercent >= 60
                    ? 'text-primary-600'
                    : 'text-neutral-600'
                )}
              >
                {confidencePercent}%
              </div>
            </div>
          </div>

          <p className="text-sm text-neutral-500 mt-1 line-clamp-2">
            {recommendation.description}
          </p>

          {/* Reason tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {recommendation.triggers.slice(0, 2).map((trigger, i) => (
              <span
                key={i}
                className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600"
              >
                {trigger}
              </span>
            ))}
          </div>

          {/* Price and actions */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-neutral-100">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-neutral-900">
                {formatCurrency(recommendation.recommendedPrice)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-sm text-neutral-400 line-through">
                    {formatCurrency(recommendation.originalPrice)}
                  </span>
                  <Badge variant="primary" className="text-xs">
                    <Percent className="w-3 h-3 mr-0.5" />
                    {recommendation.discountPercent}% off
                  </Badge>
                </>
              )}
            </div>

            {/* Action buttons */}
            {sentVia ? (
              <div className="flex items-center gap-2 text-success-600 text-sm">
                <CheckCircle className="w-4 h-4" />
                Sent via {sentVia === 'EMAIL' ? 'Email' : 'WhatsApp'}
              </div>
            ) : (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleSendOffer('EMAIL')}
                  disabled={isPending}
                  className="gap-1"
                >
                  {isPending ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Mail className="w-3 h-3" />
                  )}
                  Email
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => handleSendOffer('WHATSAPP')}
                  disabled={isPending}
                  className="gap-1"
                >
                  {isPending ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <MessageCircle className="w-3 h-3" />
                  )}
                  WhatsApp
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
