import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const createTourBookingSchema = z.object({
  userId: z.string(),
  packageId: z.string(),
  bookingDate: z.string(),
  numAdults: z.number().int().positive(),
  numChildren: z.number().int().nonnegative().default(0),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = createTourBookingSchema.parse(body)

    // Fetch package to calculate total amount
    const pkg = await prisma.tourPackage.findUnique({
      where: { id: validated.packageId },
    })

    if (!pkg) {
      return NextResponse.json(
        { error: 'Package not found' },
        { status: 404 }
      )
    }

    if (!pkg.isActive) {
      return NextResponse.json(
        { error: 'Package is not currently available' },
        { status: 400 }
      )
    }

    const totalAmount = pkg.pricePerPerson * (validated.numAdults + validated.numChildren)

    const booking = await prisma.tourBooking.create({
      data: {
        userId: validated.userId,
        packageId: validated.packageId,
        bookingDate: new Date(validated.bookingDate),
        numAdults: validated.numAdults,
        numChildren: validated.numChildren,
        totalAmount,
        status: 'PENDING',
      },
      include: {
        package: true,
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
    console.error('❌ Error creating tour booking:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create tour booking' },
      { status: 500 }
    )
  }
}
