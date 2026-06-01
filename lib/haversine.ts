/**
 * Calculate the distance between two GPS coordinates using the Haversine formula
 * @returns Distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c

  return Math.round(distance * 100) / 100 // Round to 2 decimal places
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}

/**
 * Calculate fare based on distance and vehicle type
 */
export function calculateFare(
  distanceKm: number,
  vehicleType: 'BIKE' | 'AUTO' | 'CAB' | 'SUV'
): { fareMin: number; fareMax: number; etaMinutes: number } {
  const rates = {
    BIKE: { perKm: 8, min: 30 },
    AUTO: { perKm: 12, min: 50 },
    CAB: { perKm: 16, min: 80 },
    SUV: { perKm: 22, min: 120 },
  }

  const rate = rates[vehicleType]
  const baseFare = Math.round(distanceKm * rate.perKm)
  const fareMin = Math.max(baseFare, rate.min)
  const fareMax = Math.round(fareMin * 1.3) // 30% surge pricing max

  // Estimate ETA: assume average speed of 30 km/h in city
  const etaMinutes = Math.round((distanceKm / 30) * 60)

  return { fareMin, fareMax, etaMinutes }
}
