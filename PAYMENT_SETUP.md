# Razorpay Payment Integration Setup

## ✅ What's Been Added

### **API Routes:**
1. `/api/payments/create-order` - Creates Razorpay order
2. `/api/payments/verify` - Verifies payment signature

### **Components:**
1. `PaymentSection` - Payment UI component with Razorpay checkout
2. `/payment-success` - Success page after payment

### **Features:**
- ✅ Secure payment signature verification
- ✅ Auto-update booking status to CONFIRMED after payment
- ✅ Payment records stored in database
- ✅ Success/failure handling
- ✅ Redirect to success page with booking details

---

## 🔧 Setup Steps (Required)

### **Step 1: Get Razorpay Test Keys**

1. Go to: https://dashboard.razorpay.com/sign-up
2. Create a free account (use test mode for development)
3. Navigate to **Settings → API Keys**
4. Generate **Test Mode** keys:
   - **Key ID** (starts with `rzp_test_`)
   - **Key Secret**

### **Step 2: Add Keys to .env.local**

```bash
# .env.local
RAZORPAY_KEY_ID="rzp_test_your_key_id_here"
RAZORPAY_KEY_SECRET="your_secret_here"
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_your_key_id_here"
```

### **Step 3: Restart Dev Server**

```bash
# Stop the server (Ctrl+C) and restart
cd /Users/prathameshtiwari/kumbh-mela-platform/frontend/kumbh-path-landing-page
npx next dev --port 3001
```

---

## 🧪 Test the Payment Flow

### **Test Cards (Razorpay Test Mode):**

**Success Card:**
- Card: `4111 1111 1111 1111`
- CVV: Any 3 digits
- Expiry: Any future date

**Failure Card:**
- Card: `4111 1111 1111 1234`
- CVV: Any 3 digits
- Expiry: Any future date

**UPI (Test):**
- UPI ID: `success@razorpay`

**Net Banking (Test):**
- Any bank, will auto-succeed

---

## 📱 Integration with Booking Flow

### **Ride Booking:**

After creating a ride booking, show the `PaymentSection`:

```tsx
import { PaymentSection } from '@/components/payment/PaymentSection'

// In your booking confirmation page
{booking && (
  <PaymentSection
    bookingId={booking.id}
    bookingType="RIDE"
    amount={booking.fareEstimate}
    userId={user.id}
    onSuccess={(paymentId) => {
      router.push(`/payment-success?bookingId=${booking.id}&paymentId=${paymentId}&type=RIDE`)
    }}
    onError={(error) => {
      console.error('Payment failed:', error)
    }}
  />
)}
```

### **Tour Booking:**

```tsx
<PaymentSection
  bookingId={tourBooking.id}
  bookingType="TOUR"
  amount={tourBooking.totalAmount}
  userId={user.id}
  onSuccess={(paymentId) => {
    router.push(`/payment-success?bookingId=${tourBooking.id}&paymentId=${paymentId}&type=TOUR`)
  }}
/>
```

---

## 🔄 Payment Flow

```
User clicks "Pay"
    ↓
Create Razorpay order via API
    ↓
Open Razorpay checkout modal
    ↓
User enters payment details
    ↓
Payment successful → Get signature
    ↓
Verify signature on backend
    ↓
Update booking status to CONFIRMED
    ↓
Update payment status to PAID
    ↓
Redirect to success page
    ↓
Show booking confirmation
```

---

## 💾 Database Updates

**Payment Table:**
```prisma
model Payment {
  id                String
  userId            String
  bookingId         String?     // For RIDE
  tourBookingId     String?     // For TOUR
  bookingType       RIDE | TOUR
  razorpayOrderId   String
  razorpayPaymentId String?
  amount            Int
  status            CREATED → CAPTURED → SETTLED
  paymentMethod     String?
}
```

**Booking Status Update:**
- `SEARCHING` → `CONFIRMED` (after payment)
- `paymentStatus`: `PENDING` → `PAID`
- `fareFinal`: Set to payment amount

---

## 🚨 Important Notes

### **Test Mode vs Production:**

**Test Mode:**
- Use `rzp_test_*` keys
- No real money charged
- Use test cards above
- Perfect for development

**Production Mode:**
- Use `rzp_live_*` keys
- Real money charged
- Requires Razorpay account verification
- Add production keys when ready to go live

### **Security:**

✅ **Never expose Key Secret on frontend**
✅ **Always verify payment signature**
✅ **Store all payment records in database**
✅ **Use HTTPS in production**

---

## 🎯 Next Steps

1. **Add Razorpay keys to .env.local**
2. **Restart dev server**
3. **Test payment with test cards**
4. **Verify booking status updates in Supabase**
5. **Check payment records in `payments` table**

---

## 📋 Verification Checklist

After adding keys and testing:

- [ ] Razorpay checkout opens
- [ ] Payment succeeds with test card
- [ ] Payment record created in `payments` table
- [ ] Booking status updated to `CONFIRMED`
- [ ] Payment status updated to `PAID`
- [ ] Success page shows booking details
- [ ] Dashboard shows confirmed booking

---

## 🔗 Useful Links

- Razorpay Dashboard: https://dashboard.razorpay.com
- Test Cards: https://razorpay.com/docs/payments/payments/test-card/
- API Docs: https://razorpay.com/docs/api/

---

**Ready to test? Add your Razorpay test keys to `.env.local` and try it out!**
