'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, CreditCard, CheckCircle } from 'lucide-react'

declare global {
  interface Window {
    Razorpay: any
  }
}

interface PaymentSectionProps {
  bookingId: string
  bookingType: 'RIDE' | 'TOUR'
  amount: number
  userId: string
  onSuccess?: (paymentId: string) => void
  onError?: (error: string) => void
}

export function PaymentSection({
  bookingId,
  bookingType,
  amount,
  userId,
  onSuccess,
  onError,
}: PaymentSectionProps) {
  const [loading, setLoading] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePayment = async () => {
    setLoading(true)
    setError(null)

    try {
      // Step 1: Create Razorpay order
      const orderResponse = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId,
          bookingType,
          amount,
          userId,
        }),
      })

      if (!orderResponse.ok) {
        const errorData = await orderResponse.json()
        throw new Error(errorData.message || errorData.error || 'Failed to create order')
      }

      const orderData = await orderResponse.json()

      // Step 2: Load Razorpay SDK if not already loaded
      if (!window.Razorpay) {
        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        script.async = true
        document.head.appendChild(script)
        await new Promise((resolve) => {
          script.onload = resolve
        })
      }

      // Step 3: Open Razorpay checkout
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'KumbhPath',
        description: `${bookingType} Booking Payment`,
        order_id: orderData.orderId,
        handler: async function (response: any) {
          try {
            // Step 4: Verify payment signature
            const verifyResponse = await fetch('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
              }),
            })

            if (!verifyResponse.ok) {
              throw new Error('Payment verification failed')
            }

            const verifyData = await verifyResponse.json()
            setPaymentSuccess(true)
            onSuccess?.(verifyData.paymentId)
          } catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'Payment verification failed'
            setError(errorMsg)
            onError?.(errorMsg)
          }
        },
        prefill: {
          name: '',
          email: '',
          contact: '',
        },
        theme: {
          color: '#D4AF37', // KumbhPath gold color
        },
        modal: {
          ondismiss: () => {
            setLoading(false)
            setError('Payment cancelled')
          },
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Payment failed'
      setError(errorMsg)
      onError?.(errorMsg)
      setLoading(false)
    }
  }

  if (paymentSuccess) {
    return (
      <Card className="border-green-200 bg-green-50">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center gap-4 py-4">
            <CheckCircle className="h-16 w-16 text-green-600" />
            <h3 className="text-xl font-semibold text-green-900">Payment Successful!</h3>
            <p className="text-sm text-green-700 text-center">
              Your booking has been confirmed. Check your dashboard for details.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Complete Payment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
          <span className="font-medium">Amount to Pay</span>
          <span className="text-2xl font-bold">₹{amount}</span>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handlePayment}
          disabled={loading}
          className="w-full"
          size="lg"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard className="mr-2 h-4 w-4" />
              Pay ₹{amount}
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Secure payment powered by Razorpay
        </p>
      </CardContent>
    </Card>
  )
}
