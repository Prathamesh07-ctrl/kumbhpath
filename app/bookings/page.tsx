'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { PageShell } from '@/components/site/page-shell'
import { GlassPanel } from '@/components/site/glass-panel'
import { FadeIn } from '@/components/site/fade-in'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TRIP_TYPE_LABELS, formatCurrency } from '@/lib/booking-config'
import { getDemoBookings } from '@/lib/demo-bookings'
import type { AppBooking } from '@/types/database'
import type { TripType } from '@/lib/booking-config'
import { ArrowLeft, Calendar, Car } from 'lucide-react'

export default function BookingsPage() {
  const [bookings, setBookings] = useState<AppBooking[]>([])

  useEffect(() => {
    setBookings(getDemoBookings())
  }, [])

  const upcoming = bookings.filter((b) => b.status === 'upcoming')
  const past = bookings.filter((b) => b.status !== 'upcoming')

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
          <h1 className="text-3xl font-bold">My Bookings</h1>
        </FadeIn>

        <FadeIn delay={0.05}>
          <h2 className="text-lg font-semibold mb-3">Upcoming</h2>
          {upcoming.length === 0 ? (
            <GlassPanel className="p-6 mb-8 text-muted-foreground text-sm">
              No upcoming bookings.{' '}
              <Link href="/booking" className="text-primary hover:underline">
                Book a ride
              </Link>
            </GlassPanel>
          ) : (
            <ul className="space-y-3 mb-8">
              {upcoming.map((b) => (
                <BookingItem key={b.id} booking={b} />
              ))}
            </ul>
          )}
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="text-lg font-semibold mb-3">Past</h2>
          {past.length === 0 ? (
            <GlassPanel className="p-6 text-muted-foreground text-sm">
              No past bookings yet.
            </GlassPanel>
          ) : (
            <ul className="space-y-3">
              {past.map((b) => (
                <BookingItem key={b.id} booking={b} />
              ))}
            </ul>
          )}
        </FadeIn>

        <Button className="mt-8 w-full sm:w-auto" asChild>
          <Link href="/booking">New booking</Link>
        </Button>
      </div>
    </PageShell>
  )
}

function BookingItem({ booking }: { booking: AppBooking }) {
  const tripLabel =
    TRIP_TYPE_LABELS[booking.tripType as TripType] ?? booking.tripType

  return (
    <GlassPanel className="p-4">
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="font-medium">
            {booking.pickup} → {booking.destination}
          </p>
          <p className="text-xs text-muted-foreground mt-1 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {booking.date} · {booking.time}
            </span>
            <span className="inline-flex items-center gap-1">
              <Car className="h-3 w-3" />
              {booking.vehicleType} · {tripLabel}
            </span>
          </p>
        </div>
        <div className="text-right shrink-0">
          {booking.estimatedFare != null && (
            <p className="text-sm font-semibold text-accent">
              {formatCurrency(booking.estimatedFare)}
            </p>
          )}
          <Badge className="mt-1 capitalize">{booking.status}</Badge>
        </div>
      </div>
    </GlassPanel>
  )
}
