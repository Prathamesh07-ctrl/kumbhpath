/**
 * Client-safe types mirroring Prisma models.
 * Do not import @prisma/client in client components.
 */

export interface AppUser {
  id: string
  name: string | null
  email: string | null
  phone: string | null
  role: 'TOURIST' | 'DRIVER' | 'ADMIN'
  authProvider: 'GOOGLE' | 'EMAIL' | 'PHONE'
  created_at: string | Date
  updated_at: string | Date
}

export interface AppBooking {
  id: string
  userId: string
  driverId: string | null
  vehicleType: 'BIKE' | 'AUTO' | 'CAB' | 'SUV'
  pickupAddress: string
  pickupLat: number
  pickupLng: number
  dropoffAddress: string
  dropoffLat: number
  dropoffLng: number
  distanceKm: number
  fareEstimate: number
  fareFinal: number | null
  status: 'SEARCHING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED'
  createdAt: string | Date
  updatedAt: string | Date
}
