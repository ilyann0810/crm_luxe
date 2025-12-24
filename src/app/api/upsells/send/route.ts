import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const sendOfferSchema = z.object({
  guestId: z.string(),
  productId: z.string(),
  channel: z.enum(['EMAIL', 'WHATSAPP', 'SMS']),
  discountPercent: z.number().optional(),
})

// POST /api/upsells/send
// Send an upsell offer to a guest
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = sendOfferSchema.parse(body)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // In production, this would:
    // 1. Create an UpsellOffer record in the database
    // 2. Send the actual email/WhatsApp/SMS
    // 3. Update the upsell rule stats
    // 4. Log the activity

    // Mock response
    const offerId = `offer-${Date.now()}`

    console.log('Sending upsell offer:', {
      offerId,
      ...data,
    })

    return NextResponse.json({
      success: true,
      offerId,
      message: `Offer sent via ${data.channel}`,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error sending upsell offer:', error)
    return NextResponse.json(
      { error: 'Failed to send offer' },
      { status: 500 }
    )
  }
}
