export interface DemoBooking {
  id: string
  userId: string
  pickup: string
  destination: string
  date: string
  time: string
  vehicleType: string
  tripType: string
  totalTravelers: number
  adults: number | null
  children: number | null
  seniorCitizens: number | null
  groupSize: number | null
  passengers: number
  passengerGender?: 'male' | 'female' | 'other'
  passengerAge?: number
  estimatedFare: number
  status: 'SEARCHING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  createdAt: string
}

const STORAGE_KEY = 'kumbhpath_demo_bookings'

export const DEMO_PROFILE = {
  display_name: 'Pilgrim Guest',
  email: 'guest@kumbhpath.demo',
  phone: '+91 98765 43210',
  photo_url: null as string | null,
  created_at: '2026-01-15T00:00:00.000Z',
}

export const DEMO_BOOKINGS: DemoBooking[] = [
  {
    id: 'demo-1',
    userId: 'demo',
    pickup: 'Nashik Road Railway Station',
    destination: 'Trimbakeshwar Temple',
    date: '2027-02-10',
    time: '06:00',
    vehicleType: 'CAB',
    tripType: 'family',
    totalTravelers: 4,
    adults: 2,
    children: 1,
    seniorCitizens: 1,
    groupSize: null,
    passengers: 4,
    passengerGender: 'male',
    passengerAge: 35,
    estimatedFare: 519,
    status: 'CONFIRMED',
    createdAt: '2026-05-01T00:00:00.000Z',
  },
  {
    id: 'demo-2',
    userId: 'demo',
    pickup: 'Panchvati Ghat',
    destination: 'Ram Kund',
    date: '2027-01-28',
    time: '17:30',
    vehicleType: 'AUTO',
    tripType: 'couple',
    totalTravelers: 2,
    adults: 2,
    children: 0,
    seniorCitizens: 0,
    groupSize: null,
    passengers: 2,
    passengerGender: 'female',
    passengerAge: 28,
    estimatedFare: 189,
    status: 'COMPLETED',
    createdAt: '2026-04-12T00:00:00.000Z',
  },
]

export function getDemoBookings(): DemoBooking[] {
  if (typeof window === 'undefined') return DEMO_BOOKINGS
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const local = stored ? (JSON.parse(stored) as DemoBooking[]) : []
    return [...local, ...DEMO_BOOKINGS]
  } catch {
    return DEMO_BOOKINGS
  }
}

export function saveDemoBooking(
  booking: Omit<DemoBooking, 'id' | 'createdAt'>
): DemoBooking {
  const entry: DemoBooking = {
    ...booking,
    id: `local-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  if (typeof window === 'undefined') return entry
  const existing = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as DemoBooking[]) : []
    } catch {
      return []
    }
  })()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing]))
  return entry
}
