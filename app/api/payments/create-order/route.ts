import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createOrderSchema = z.object({
  bookingId: z.string(),
  bookingType: z.enum(['RIDE', 'TOUR']),
  amount: z.number().min(1),
  userId: z.string(),
})

/**
 * POST /api/payments/create-order
 * Creates a Razorpay order for a booking
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = createOrderSchema.parse(body)

    // Check if Razorpay keys are configured
    const keyId = process.env.RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { 
          error: 'Razorpay not configured',
          message: 'Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env.local'
        },
        { status: 503 }
      )
    }

    // Generate unique receipt number
    const receipt = `KUMBH-${Date.now()}-${Math.floor(Math.random() * 10000)}`

    // Create Razorpay order via API
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
      },
      body: JSON.stringify({
        amount: validated.amount * 100, // Razorpay expects amount in paise (1 INR = 100 paise)
        currency: 'INR',
        receipt,
        notes: {
          bookingId: validated.bookingId,
          bookingType: validated.bookingType,
          userId: validated.userId,
        },
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Razorpay order creation failed:', error)
      return NextResponse.json(
        { error: 'Failed to create payment order', details: error },
        { status: 500 }
      )
    }

    const razorpayOrder = await response.json()

    // Create payment record in database
    const payment = await prisma.payment.create({
      data: {
        userId: validated.userId,
        bookingId: validated.bookingType === 'RIDE' ? validated.bookingId : null,
        tourBookingId: validated.bookingType === 'TOUR' ? validated.bookingId : null,
        bookingType: validated.bookingType,
        razorpayOrderId: razorpayOrder.id,
        amount: validated.amount,
        status: 'CREATED',
      },
    })

    return NextResponse.json({
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: keyId,
      paymentId: payment.id,
    })
  } catch (error) {
    console.error('❌ Error creating payment order:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create payment order', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
