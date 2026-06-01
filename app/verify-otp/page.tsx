import { redirect } from 'next/navigation'

/** Phone OTP is disabled — redirect to email login. */
export default function VerifyOtpPage() {
  redirect('/login')
}
