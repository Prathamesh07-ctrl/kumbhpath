'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  CheckCircle2,
  Users,
  Car,
  MapPin,
  Calendar,
  Clock,
  IndianRupee,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { GlassPanel } from '@/components/site/glass-panel'
import { FadeIn } from '@/components/site/fade-in'
import {
  TRIP_TYPES,
  TRIP_TYPE_LABELS,
  ALL_VEHICLES,
  type TripType,
  type VehicleType,
  getRecommendedVehicles,
  calculateTotalTravelers,
  estimateFare,
  formatCurrency,
} from '@/lib/booking-config'
import { getDestination, getPackage } from '@/lib/site-content'
import { saveDemoBooking } from '@/lib/demo-bookings'

type Step = 'form' | 'confirm'

export function BookingForm() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [step, setStep] = useState<Step>('form')
  const [tripType, setTripType] = useState<TripType>('solo')
  const [adults, setAdults] = useState('2')
  const [children, setChildren] = useState('0')
  const [seniorCitizens, setSeniorCitizens] = useState('0')
  const [groupSize, setGroupSize] = useState('4')
  const [seniorTravelers, setSeniorTravelers] = useState('2')

  const [pickup, setPickup] = useState('Nashik Road Railway Station')
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('06:00')
  const [vehicleType, setVehicleType] = useState<string>('')

  const [passengerGender, setPassengerGender] = useState<'male' | 'female' | 'other'>('male')
  const [passengerAge, setPassengerAge] = useState('25')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const destSlug = searchParams.get('destination')
    const destName = searchParams.get('destinationName')
    const pkgSlug = searchParams.get('package')
    const trip = searchParams.get('tripType') as TripType | null

    if (destName) setDestination(destName)
    else if (destSlug) {
      const d = getDestination(destSlug)
      if (d) setDestination(d.name)
    }

    if (pkgSlug) {
      const p = getPackage(pkgSlug)
      if (p) {
        setTripType(p.tripType)
        if (!destName && !destSlug) {
          setDestination('Trimbakeshwar Temple')
        }
      }
    } else if (trip && TRIP_TYPES.includes(trip)) {
      setTripType(trip)
    }
  }, [searchParams])

  const recommendedVehicles = useMemo(
    () => getRecommendedVehicles(tripType),
    [tripType]
  )

  const totalTravelers = useMemo(
    () =>
      calculateTotalTravelers({
        tripType,
        adults:
          tripType === 'senior_citizens'
            ? Number(seniorTravelers) || 1
            : Number(adults) || 0,
        children: Number(children) || 0,
        seniorCitizens: Number(seniorCitizens) || 0,
        groupSize: Number(groupSize) || 0,
      }),
    [tripType, adults, children, seniorCitizens, groupSize, seniorTravelers]
  )

  const fare = useMemo(() => {
    if (!vehicleType || !ALL_VEHICLES.includes(vehicleType as VehicleType)) {
      return null
    }
    return estimateFare(vehicleType as VehicleType, totalTravelers)
  }, [vehicleType, totalTravelers])

  useEffect(() => {
    if (!vehicleType || !recommendedVehicles.includes(vehicleType as VehicleType)) {
      setVehicleType(recommendedVehicles[0] ?? '')
    }
  }, [tripType, recommendedVehicles, vehicleType])

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!pickup.trim() || !destination.trim() || !date || !time) {
      setError('Please fill pickup, destination, date, and time')
      return
    }
    if (!vehicleType) {
      setError('Please select a vehicle')
      return
    }
    if (tripType === 'friends' && (Number(groupSize) < 2 || Number(groupSize) > 20)) {
      setError('Group size should be between 2 and 20')
      return
    }
    if (!passengerAge || Number(passengerAge) < 1 || Number(passengerAge) > 120) {
      setError('Please enter a valid age (1-120)')
      return
    }

    setStep('confirm')
  }

  const handleConfirmBooking = async () => {
    setError(null)
    setSubmitting(true)
    try {
      saveDemoBooking({
        userId: 'demo',
        pickup: pickup.trim(),
        destination: destination.trim(),
        date,
        time,
        vehicleType,
        tripType,
        totalTravelers,
        passengers: totalTravelers,
        adults:
          tripType === 'family'
            ? Number(adults) || 0
            : tripType === 'senior_citizens'
              ? Number(seniorTravelers) || 1
              : tripType === 'couple'
                ? 2
                : tripType === 'solo'
                  ? 1
                  : null,
        children: tripType === 'family' ? Number(children) || 0 : null,
        seniorCitizens: tripType === 'family' ? Number(seniorCitizens) || 0 : null,
        groupSize: tripType === 'friends' ? Number(groupSize) || 0 : null,
        passengerGender,
        passengerAge: Number(passengerAge),
        estimatedFare: fare ?? 0,
        status: 'SEARCHING' as const,
      })
      setSuccess(true)
      setTimeout(() => router.push('/dashboard'), 1800)
    } catch {
      setError('Failed to save booking. Please try again.')
      setStep('form')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <FadeIn>
        <GlassPanel variant="accent" className="p-10 text-center max-w-lg mx-auto">
          <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-4" />
          <p className="text-xl font-semibold">Booking confirmed!</p>
          <p className="text-muted-foreground text-sm mt-2">
            Redirecting to your dashboard...
          </p>
        </GlassPanel>
      </FadeIn>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <FadeIn className="lg:col-span-3">
        <GlassPanel variant="accent" className="p-6 sm:p-8">
          {step === 'form' ? (
            <form onSubmit={handleReview} className="space-y-6">
              <section className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Trip Type
                </Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TRIP_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setTripType(type)}
                      className={`px-3 py-3 rounded-xl text-sm font-medium border-2 transition-all text-left ${
                        tripType === type
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-muted/30 text-muted-foreground hover:border-primary/40'
                      }`}
                    >
                      {TRIP_TYPE_LABELS[type]}
                    </button>
                  ))}
                </div>
              </section>

              {tripType === 'family' && (
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-muted/40 border border-border/60">
                  <div className="space-y-2">
                    <Label htmlFor="adults">Adults</Label>
                    <Input id="adults" type="number" min={0} max={20} value={adults} onChange={(e) => setAdults(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="children">Children</Label>
                    <Input id="children" type="number" min={0} max={20} value={children} onChange={(e) => setChildren(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="seniors">Senior Citizens</Label>
                    <Input id="seniors" type="number" min={0} max={20} value={seniorCitizens} onChange={(e) => setSeniorCitizens(e.target.value)} />
                  </div>
                </section>
              )}

              {tripType === 'friends' && (
                <section className="space-y-2">
                  <Label htmlFor="groupSize">Group Size</Label>
                  <Input id="groupSize" type="number" min={2} max={20} value={groupSize} onChange={(e) => setGroupSize(e.target.value)} className="max-w-xs" />
                </section>
              )}

              {tripType === 'senior_citizens' && (
                <section className="space-y-2">
                  <Label htmlFor="seniorTravelers">Number of Travelers</Label>
                  <Input id="seniorTravelers" type="number" min={1} max={15} value={seniorTravelers} onChange={(e) => setSeniorTravelers(e.target.value)} className="max-w-xs" />
                </section>
              )}

              <div className="flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/20">
                <span className="text-sm font-medium text-muted-foreground">Total Travelers</span>
                <span className="text-2xl font-bold text-primary">{totalTravelers}</span>
              </div>

              <section className="space-y-4 p-4 rounded-xl bg-muted/40 border border-border/60">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Primary Passenger Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={passengerGender} onValueChange={(value) => setPassengerGender(value as 'male' | 'female' | 'other')}>
                      <SelectTrigger id="gender">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      min={1} 
                      max={120} 
                      value={passengerAge} 
                      onChange={(e) => setPassengerAge(e.target.value)} 
                      placeholder="25"
                    />
                  </div>
                </div>
              </section>

              <section className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-primary" />
                  Vehicle
                  <span className="text-xs text-muted-foreground font-normal">
                    (recommended for {TRIP_TYPE_LABELS[tripType]})
                  </span>
                </Label>
                <Select value={vehicleType} onValueChange={setVehicleType}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {ALL_VEHICLES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                        {recommendedVehicles.includes(type) ? ' ★' : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </section>

              <section className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pickup" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Pickup Location
                  </Label>
                  <Input id="pickup" value={pickup} onChange={(e) => setPickup(e.target.value)} placeholder="e.g. Nashik Road Station" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input id="destination" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="e.g. Ram Kund" required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Date
                    </Label>
                    <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Time
                    </Label>
                    <Input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
                  </div>
                </div>
              </section>

              {error && (
                <p className="text-sm text-destructive text-center bg-destructive/10 py-2 rounded-lg border border-destructive/30">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary">
                Review Booking
              </Button>
            </form>
          ) : (
            <div className="space-y-6">
              <p className="text-muted-foreground text-sm">
                Confirm your trip details and estimated fare before booking.
              </p>
              {error && (
                <p className="text-sm text-destructive text-center bg-destructive/10 py-2 rounded-lg">
                  {error}
                </p>
              )}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setStep('form')} disabled={submitting}>
                  Edit Details
                </Button>
                <Button type="button" className="flex-1 bg-gradient-to-r from-primary to-secondary" onClick={handleConfirmBooking} disabled={submitting}>
                  {submitting ? 'Confirming...' : 'Confirm Booking'}
                </Button>
              </div>
            </div>
          )}
        </GlassPanel>
      </FadeIn>

      <FadeIn delay={0.1} className="lg:col-span-2">
        <GlassPanel variant="accent" className="p-6 sticky top-24">
          <h2 className="text-lg font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Booking Summary
          </h2>
          <dl className="space-y-3 text-sm">
            <SummaryRow label="Trip Type" value={TRIP_TYPE_LABELS[tripType]} />
            <SummaryRow label="Travelers" value={String(totalTravelers)} />
            <SummaryRow label="Gender" value={passengerGender.charAt(0).toUpperCase() + passengerGender.slice(1)} />
            <SummaryRow label="Age" value={passengerAge} />
            <SummaryRow label="Vehicle" value={vehicleType || '—'} highlight={recommendedVehicles.includes(vehicleType as VehicleType)} />
            <SummaryRow label="Pickup" value={pickup || '—'} />
            <SummaryRow label="Destination" value={destination || '—'} />
            <SummaryRow label="Date" value={date || '—'} />
            <SummaryRow label="Time" value={time || '—'} />
          </dl>
          <div className="mt-6 pt-4 border-t border-border/60">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground flex items-center gap-2 text-sm">
                <IndianRupee className="w-4 h-4 text-accent" />
                Estimated Fare
              </span>
              <span className="text-2xl font-bold text-accent">
                {fare != null ? formatCurrency(fare) : '—'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Final fare may vary based on traffic. Pay after ride.
            </p>
          </div>
        </GlassPanel>
      </FadeIn>
    </div>
  )
}

function SummaryRow({
  label,
  value,
  highlight,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={`font-medium text-right ${highlight ? 'text-primary' : ''}`}>{value}</dd>
    </div>
  )
}
