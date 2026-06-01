import { NextRequest, NextResponse } from 'next/server'
import { getAuthenticatedUser } from '@/lib/auth-server'
import { prisma } from '@/lib/prisma'
import {
  ALL_VEHICLES,
  TRIP_TYPES,
  type TripType,
  calculateTotalTravelers,
  isValidVehicleForTrip,
} from '@/lib/booking-config'

export async function GET() {
  try {
    const user = await getAuthenticatedUser()

    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const bookings = await prisma.booking.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ success: true, bookings })
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser()

    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const {
      pickup,
      destination,
      vehicleType,
      date,
      time,
      tripType,
      adults,
      children,
      seniorCitizens,
      groupSize,
      estimatedFare,
    } = body

    if (!pickup || !destination || !vehicleType || !date || !time || !tripType) {
      return NextResponse.json(
        { success: false, error: 'All booking fields are required' },
        { status: 400 }
      )
    }

    if (!TRIP_TYPES.includes(tripType as TripType)) {
      return NextResponse.json(
        { success: false, error: 'Invalid trip type' },
        { status: 400 }
      )
    }

    if (!ALL_VEHICLES.includes(vehicleType)) {
      return NextResponse.json(
        { success: false, error: 'Invalid vehicle type' },
        { status: 400 }
      )
    }

    if (!isValidVehicleForTrip(tripType as TripType, vehicleType)) {
      return NextResponse.json(
        { success: false, error: 'Vehicle not available for this trip type' },
        { status: 400 }
      )
    }

    const adultsCount = Number(adults) || 0
    const childrenCount = Number(children) || 0
    const seniorCount = Number(seniorCitizens) || 0
    const groupSizeCount = Number(groupSize) || 0

    const totalTravelers = calculateTotalTravelers({
      tripType: tripType as TripType,
      adults: adultsCount,
      children: childrenCount,
      seniorCitizens: seniorCount,
      groupSize: groupSizeCount,
    })

    if (tripType === 'family' && totalTravelers < 1) {
      return NextResponse.json(
        { success: false, error: 'Family trip requires at least one traveler' },
        { status: 400 }
      )
    }

    const booking = await prisma.booking.create({
      data: {
        userId: user.id,
        pickup,
        destination,
        vehicleType,
        date,
        time,
        tripType,
        totalTravelers,
        adults: tripType === 'family' ? adultsCount : tripType === 'senior_citizens' ? adultsCount : null,
        children: tripType === 'family' ? childrenCount : null,
        seniorCitizens: tripType === 'family' ? seniorCount : null,
        groupSize: tripType === 'friends' ? groupSizeCount : null,
        passengers: totalTravelers,
        estimatedFare: estimatedFare != null ? Number(estimatedFare) : null,
        status: 'upcoming',
      },
    })

    return NextResponse.json({ success: true, booking })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}
