'use client'

import { Suspense } from 'react'
import { PageShell } from '@/components/site/page-shell'
import { FadeIn } from '@/components/site/fade-in'
import { BookingForm } from '@/components/booking/booking-form'

function BookingContent() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Book Your Ride
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Choose your trip type, vehicle, and schedule. Sacred Nashik routes with
          transparent fares and premium pilgrim care.
        </p>
      </FadeIn>
      <BookingForm />
    </div>
  )
}

export default function BookingPage() {
  return (
    <PageShell>
      <Suspense
        fallback={
          <div className="max-w-6xl mx-auto px-4 py-20 text-center text-muted-foreground">
            Loading booking form...
          </div>
        }
      >
        <BookingContent />
      </Suspense>
    </PageShell>
  )
}
