export const TRIP_TYPES = [
  'solo',
  'couple',
  'family',
  'friends',
  'senior_citizens',
] as const

export type TripType = (typeof TRIP_TYPES)[number]

export const TRIP_TYPE_LABELS: Record<TripType, string> = {
  solo: 'Solo Traveler',
  couple: 'Couple',
  family: 'Family',
  friends: 'Group',
  senior_citizens: 'Senior Citizens',
}

export const ALL_VEHICLES = [
  'Bike',
  'Auto',
  'Sedan',
  'SUV',
  'Tempo Traveller',
] as const

export type VehicleType = (typeof ALL_VEHICLES)[number]

export const VEHICLE_RECOMMENDATIONS: Record<TripType, VehicleType[]> = {
  solo: ['Bike', 'Auto'],
  couple: ['Auto', 'Sedan'],
  family: ['Sedan', 'SUV', 'Tempo Traveller'],
  friends: ['SUV', 'Tempo Traveller'],
  senior_citizens: ['Sedan', 'SUV'],
}

/** Base fare in INR (estimate before confirmation) */
const FARE_BASE: Record<VehicleType, number> = {
  Bike: 99,
  Auto: 149,
  Sedan: 399,
  SUV: 599,
  'Tempo Traveller': 1299,
}

const FARE_PER_EXTRA_TRAVELER = 40

export function getRecommendedVehicles(tripType: TripType): VehicleType[] {
  return VEHICLE_RECOMMENDATIONS[tripType]
}

export function calculateTotalTravelers(params: {
  tripType: TripType
  adults: number
  children: number
  seniorCitizens: number
  groupSize: number
}): number {
  switch (params.tripType) {
    case 'solo':
      return 1
    case 'couple':
      return 2
    case 'family':
      return Math.max(1, params.adults + params.children + params.seniorCitizens)
    case 'friends':
      return Math.max(1, params.groupSize)
    case 'senior_citizens':
      return Math.max(1, params.adults)
    default:
      return 1
  }
}

export function estimateFare(
  vehicleType: VehicleType,
  totalTravelers: number
): number {
  const base = FARE_BASE[vehicleType] ?? 399
  const extra = Math.max(0, totalTravelers - 1) * FARE_PER_EXTRA_TRAVELER
  return base + extra
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function isValidVehicleForTrip(
  tripType: TripType,
  vehicle: string
): boolean {
  return ALL_VEHICLES.includes(vehicle as VehicleType)
}
