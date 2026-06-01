import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const booking = await prisma.booking.findUnique({
      where: { id },
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    // Only allow cancellation if status is SEARCHING or CONFIRMED
    if (booking.status !== 'SEARCHING' && booking.status !== 'CONFIRMED') {
      return NextResponse.json(
        { error: 'Booking can only be cancelled when searching or confirmed' },
        { status: 400 }
      )
    }

    const cancelledBooking = await prisma.booking.update({
      where: { id },
      data: {
        status: 'CANCELLED',
      },
    })

    return NextResponse.json(cancelledBooking)
  } catch (error) {
    console.error('❌ Error cancelling booking:', error)
    return NextResponse.json(
      { error: 'Failed to cancel booking' },
      { status: 500 }
    )
  }
}
