'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PageShell } from '@/components/site/page-shell'
import { GlassPanel } from '@/components/site/glass-panel'
import { FadeIn } from '@/components/site/fade-in'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/hooks/useAuth'
import type { AppBooking } from '@/types/database'
import {
  Mail,
  Phone,
  Calendar,
  Car,
  ArrowRight,
  MapPin,
  Package,
  Compass,
  Loader2,
} from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [rideBookings, setRideBookings] = useState<AppBooking[]>([])
  const [tourBookings, setTourBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.id) {
      setLoading(false)
      return
    }

    const fetchBookings = async () => {
      try {
        // Fetch ride bookings
        const rideRes = await fetch(`/api/rides/my?userId=${user.id}`)
        if (rideRes.ok) {
          const rides = await rideRes.json()
          setRideBookings(rides)
        }

        // Fetch tour bookings
        const tourRes = await fetch(`/api/tour-bookings/my?userId=${user.id}`)
        if (tourRes.ok) {
          const tours = await tourRes.json()
          setTourBookings(tours)
        }
      } catch (error) {
        console.error('Failed to fetch bookings:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [user])

  if (authLoading || loading) {
    return (
      <PageShell>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </PageShell>
    )
  }

  if (!user) {
    return (
      <PageShell>
        <div className="max-w-2xl mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
          <p className="text-muted-foreground mb-6">
            You need to sign in to view your dashboard.
          </p>
          <Button asChild>
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </PageShell>
    )
  }

  const activeRides = rideBookings.filter(
    (b) => b.status === 'SEARCHING' || b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS'
  )
  const completedRides = rideBookings.filter((b) => b.status === 'COMPLETED')
  const cancelledBookings = rideBookings.filter((b) => b.status === 'CANCELLED')
  const allBookings = [...rideBookings, ...tourBookings]

  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })

  return (
    <PageShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Welcome back, {user.name || 'Traveler'}!
            </h1>
            <p className="text-muted-foreground mt-1">
              Your bookings and travel summary
            </p>
          </div>
        </FadeIn>

        {/* Profile Card */}
        <FadeIn delay={0.05}>
          <GlassPanel variant="accent" className="p-6 sm:p-8 mb-6">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground text-3xl font-bold border-4 border-primary/30 shrink-0">
                {(user.name || user.email || 'U').charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl font-bold mb-3">{user.name || 'User'}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                  {user.email && (
                    <span className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-primary shrink-0" />
                      {user.email}
                    </span>
                  )}
                  {user.phone && (
                    <span className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary shrink-0" />
                      {user.phone}
                    </span>
                  )}
                  <span className="flex items-center gap-2 sm:col-span-2">
                    <Calendar className="h-4 w-4 text-primary shrink-0" />
                    Member since {formatDate(user.created_at)}
                  </span>
                </div>
              </div>
            </div>
          </GlassPanel>
        </FadeIn>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <FadeIn delay={0.1}>
            <Button
              className="w-full h-24 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              onClick={() => router.push('/booking')}
            >
              <Car className="h-8 w-8" />
              <span className="font-semibold">Book Ride</span>
            </Button>
          </FadeIn>
          <FadeIn delay={0.12}>
            <Button
              variant="outline"
              className="w-full h-24 flex flex-col items-center justify-center gap-2 border-2"
              onClick={() => router.push('/packages')}
            >
              <Package className="h-8 w-8" />
              <span className="font-semibold">Browse Tours</span>
            </Button>
          </FadeIn>
          <FadeIn delay={0.14}>
            <Button
              variant="outline"
              className="w-full h-24 flex flex-col items-center justify-center gap-2 border-2"
              onClick={() => router.push('/explore')}
            >
              <Compass className="h-8 w-8" />
              <span className="font-semibold">Explore Places</span>
            </Button>
          </FadeIn>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <FadeIn delay={0.16}>
            <GlassPanel className="p-5">
              <p className="text-sm text-muted-foreground">Total Rides</p>
              <p className="text-3xl font-bold text-primary">{rideBookings.length}</p>
            </GlassPanel>
          </FadeIn>
          <FadeIn delay={0.18}>
            <GlassPanel className="p-5">
              <p className="text-sm text-muted-foreground">Active Rides</p>
              <p className="text-3xl font-bold text-primary">{activeRides.length}</p>
            </GlassPanel>
          </FadeIn>
          <FadeIn delay={0.20}>
            <GlassPanel className="p-5">
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-3xl font-bold text-primary">{completedRides.length}</p>
            </GlassPanel>
          </FadeIn>
          <FadeIn delay={0.22}>
            <GlassPanel className="p-5">
              <p className="text-sm text-muted-foreground">Tour Packages</p>
              <p className="text-3xl font-bold text-primary">{tourBookings.length}</p>
            </GlassPanel>
          </FadeIn>
        </div>

        {/* Active Bookings */}
        {activeRides.length > 0 && (
          <FadeIn delay={0.24}>
            <GlassPanel variant="accent" className="p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Active Rides</h3>
              </div>
              <ul className="space-y-4">
                {activeRides.map((b) => (
                  <BookingRow key={b.id} booking={b} formatDate={formatDate} />
                ))}
              </ul>
            </GlassPanel>
          </FadeIn>
        )}

        {/* Recent Bookings */}
        <FadeIn delay={0.26}>
          <GlassPanel className="p-6">
            <h3 className="text-lg font-semibold mb-4">All Bookings</h3>
            {allBookings.length === 0 ? (
              <div className="text-center py-12">
                <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">No bookings yet</p>
                <Button asChild>
                  <Link href="/booking">Book Your First Ride</Link>
                </Button>
              </div>
            ) : (
              <ul className="space-y-4">
                {allBookings.slice(0, 10).map((b: any) => (
                  <BookingRow key={b.id} booking={b} formatDate={formatDate} />
                ))}
              </ul>
            )}
          </GlassPanel>
        </FadeIn>
      </div>
    </PageShell>
  )
}

function BookingRow({
  booking,
  formatDate,
}: {
  booking: AppBooking
  formatDate: (d: string | Date) => string
}) {
  const statusColors = {
    SEARCHING: 'bg-blue-500',
    CONFIRMED: 'bg-green-500',
    IN_PROGRESS: 'bg-yellow-500',
    COMPLETED: 'bg-gray-500',
    CANCELLED: 'bg-red-500',
  }

  return (
    <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-muted/30 border border-border/60">
      <div className="space-y-1 flex-1">
        <p className="font-medium flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary shrink-0" />
          {booking.pickupAddress} → {booking.dropoffAddress}
        </p>
        <p className="text-xs text-muted-foreground flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatDate(booking.createdAt)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Car className="h-3 w-3" />
            {booking.vehicleType}
          </span>
          <span className="inline-flex items-center gap-1">
            {booking.distanceKm} km
          </span>
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-sm font-semibold text-accent">
          ₹{booking.fareEstimate}
        </span>
        <Badge
          variant={
            booking.status === 'COMPLETED'
              ? 'secondary'
              : booking.status === 'CANCELLED'
              ? 'destructive'
              : 'default'
          }
        >
          {booking.status.replace('_', ' ')}
        </Badge>
      </div>
    </li>
  )
}
