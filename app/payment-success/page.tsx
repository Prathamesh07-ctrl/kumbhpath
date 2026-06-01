'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Loader2, ArrowRight } from 'lucide-react'

export default function PaymentSuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState<any>(null)

  const bookingId = searchParams.get('bookingId')
  const paymentId = searchParams.get('paymentId')
  const type = searchParams.get('type') || 'RIDE'

  useEffect(() => {
    if (bookingId) {
      fetchBookingDetails()
    }
  }, [bookingId])

  const fetchBookingDetails = async () => {
    try {
      const endpoint = type === 'TOUR' 
        ? `/api/tour-bookings/${bookingId}`
        : `/api/rides/${bookingId}`
      
      const response = await fetch(endpoint)
      if (response.ok) {
        const data = await response.json()
        setBooking(data)
      }
    } catch (error) {
      console.error('Failed to fetch booking:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto">
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <div className="flex flex-col items-center gap-4">
              <CheckCircle className="h-20 w-20 text-green-600" />
              <CardTitle className="text-3xl text-center text-green-900">
                Booking Confirmed!
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <p className="text-lg text-green-800">
                Your payment was successful and your booking has been confirmed.
              </p>
              {paymentId && (
                <p className="text-sm text-green-600">
                  Payment ID: <span className="font-mono">{paymentId}</span>
                </p>
              )}
            </div>

            {booking && (
              <div className="bg-white rounded-lg p-6 space-y-4">
                <h3 className="font-semibold text-lg">Booking Details</h3>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Booking ID:</span>
                    <p className="font-mono">{booking.id.slice(0, 8)}...</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Status:</span>
                    <p className="font-semibold text-green-700">{booking.status}</p>
                  </div>
                  
                  {type === 'RIDE' ? (
                    <>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Route:</span>
                        <p>{booking.pickupAddress} → {booking.dropoffAddress}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Distance:</span>
                        <p>{booking.distanceKm} km</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Amount Paid:</span>
                        <p className="font-semibold">₹{booking.fareFinal || booking.fareEstimate}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Tour Package:</span>
                        <p>{booking.packageName || 'Tour Package'}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Travelers:</span>
                        <p>{booking.totalTravelers}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Amount Paid:</span>
                        <p className="font-semibold">₹{booking.totalAmount}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <Button onClick={() => router.push('/dashboard')} className="w-full">
                View My Bookings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button onClick={() => router.push('/')} variant="outline" className="w-full">
                Back to Home
              </Button>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
              <p className="font-semibold mb-1">What's Next?</p>
              <ul className="list-disc list-inside space-y-1">
                <li>You'll receive a confirmation email shortly</li>
                <li>Track your booking status in the dashboard</li>
                <li>For ride bookings, driver details will be shared soon</li>
                <li>Contact support for any queries or changes</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
