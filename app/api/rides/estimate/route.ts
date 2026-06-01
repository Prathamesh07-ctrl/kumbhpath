import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { calculateDistance, calculateFare } from '@/lib/haversine'

const estimateSchema = z.object({
  pickupLat: z.number().min(-90).max(90),
  pickupLng: z.number().min(-180).max(180),
  dropoffLat: z.number().min(-90).max(90),
  dropoffLng: z.number().min(-180).max(180),
  vehicleType: z.enum(['BIKE', 'AUTO', 'CAB', 'SUV']),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = estimateSchema.parse(body)

    const distanceKm = calculateDistance(
      validated.pickupLat,
      validated.pickupLng,
      validated.dropoffLat,
      validated.dropoffLng
    )

    const { fareMin, fareMax, etaMinutes } = calculateFare(
      distanceKm,
      validated.vehicleType
    )

    return NextResponse.json({
      distanceKm,
      fareMin,
      fareMax,
      etaMinutes,
      vehicleType: validated.vehicleType,
    })
  } catch (error) {
    console.error('❌ Error calculating fare estimate:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to calculate fare estimate' },
      { status: 500 }
    )
  }
}
