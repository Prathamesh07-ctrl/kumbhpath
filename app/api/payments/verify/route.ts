import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import crypto from 'crypto'

const verifyPaymentSchema = z.object({
  orderId: z.string(),
  paymentId: z.string(),
  signature: z.string(),
})

/**
 * POST /api/payments/verify
 * Verifies Razorpay payment signature and updates booking status
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = verifyPaymentSchema.parse(body)

    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!keySecret) {
      return NextResponse.json(
        { error: 'Razorpay not configured' },
        { status: 503 }
      )
    }

    // Verify signature
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${validated.orderId}|${validated.paymentId}`)
      .digest('hex')

    if (generatedSignature !== validated.signature) {
      return NextResponse.json(
        { error: 'Invalid payment signature' },
        { status: 400 }
      )
    }

    // Find payment record
    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId: validated.orderId },
    })

    if (!payment) {
      return NextResponse.json(
        { error: 'Payment record not found' },
        { status: 404 }
      )
    }

    // Update payment record
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        razorpayPaymentId: validated.paymentId,
        status: 'CAPTURED',
      },
    })

    // Update booking status based on type
    if (payment.bookingType === 'RIDE' && payment.bookingId) {
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data: {
          status: 'CONFIRMED',
          paymentStatus: 'PAID',
          fareFinal: payment.amount,
        },
      })
    } else if (payment.bookingType === 'TOUR' && payment.tourBookingId) {
      await prisma.tourBooking.update({
        where: { id: payment.tourBookingId },
        data: {
          status: 'CONFIRMED',
          paymentStatus: 'PAID',
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified and booking confirmed',
      paymentId: payment.id,
      bookingType: payment.bookingType,
    })
  } catch (error) {
    console.error('❌ Error verifying payment:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to verify payment', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
