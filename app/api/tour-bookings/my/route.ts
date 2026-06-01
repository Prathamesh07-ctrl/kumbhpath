import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      )
    }

    const bookings = await prisma.tourBooking.findMany({
      where: { userId },
      include: {
        package: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(bookings)
  } catch (error) {
    console.error('❌ Error fetching tour bookings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tour bookings' },
      { status: 500 }
    )
  }
}
