import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { calculateDistance, calculateFare } from '@/lib/haversine'

const createBookingSchema = z.object({
  userId: z.string(),
  vehicleType: z.enum(['BIKE', 'AUTO', 'CAB', 'SUV']),
  pickupAddress: z.string().min(5),
  pickupLat: z.number().min(-90).max(90),
  pickupLng: z.number().min(-180).max(180),
  dropoffAddress: z.string().min(5),
  dropoffLat: z.number().min(-90).max(90),
  dropoffLng: z.number().min(-180).max(180),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = createBookingSchema.parse(body)

    // Check if user exists
    const userExists = await prisma.user.findUnique({
      where: { id: validated.userId },
    })

    if (!userExists) {
      return NextResponse.json(
        { error: 'User not found. Please sign in first.' },
        { status: 401 }
      )
    }

    // Calculate distance and fare
    const distanceKm = calculateDistance(
      validated.pickupLat,
      validated.pickupLng,
      validated.dropoffLat,
      validated.dropoffLng
    )

    const { fareMin } = calculateFare(distanceKm, validated.vehicleType)

    // Create booking with SEARCHING status
    const booking = await prisma.booking.create({
      data: {
        userId: validated.userId,
        vehicleType: validated.vehicleType,
        pickupAddress: validated.pickupAddress,
        pickupLat: validated.pickupLat,
        pickupLng: validated.pickupLng,
        dropoffAddress: validated.dropoffAddress,
        dropoffLat: validated.dropoffLat,
        dropoffLng: validated.dropoffLng,
        distanceKm,
        fareEstimate: fareMin,
        status: 'SEARCHING',
        paymentStatus: 'PENDING',
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    })

    return NextResponse.json(booking, { status: 201 })
  } catch (error) {
    console.error('❌ Error creating booking:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}
