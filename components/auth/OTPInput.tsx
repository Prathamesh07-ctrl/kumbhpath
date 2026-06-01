/**
 * OTP Input Component
 * 
 * 6-digit OTP input with auto-focus, paste support, and individual digit boxes.
 * Designed for phone verification with smooth UX.
 */

'use client'

import React, { useState, useRef, useEffect } from 'react'

interface OTPInputProps {
  length?: number
  onComplete: (otp: string) => void
  disabled?: boolean
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  onComplete,
  disabled = false,
}) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''))
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const submittedRef = useRef(false)

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  // Check if OTP is complete (fire once per entry)
  useEffect(() => {
    const otpString = otp.join('')
    if (
      otpString.length === length &&
      otp.every((digit) => digit !== '') &&
      !submittedRef.current
    ) {
      submittedRef.current = true
      console.log('[Phone Auth] OTPInput: all digits entered')
      onComplete(otpString)
    }
    if (otpString.length < length) {
      submittedRef.current = false
    }
  }, [otp, length, onComplete])

  const handleChange = (index: number, value: string) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    
    // Handle paste (multiple digits)
    if (value.length > 1) {
      const digits = value.split('').slice(0, length)
      digits.forEach((digit, i) => {
        if (index + i < length) {
          newOtp[index + i] = digit
        }
      })
      setOtp(newOtp)
      
      // Focus last filled input
      const nextIndex = Math.min(index + digits.length, length - 1)
      inputRefs.current[nextIndex]?.focus()
      return
    }

    // Handle single digit
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
      const newOtp = [...otp]
      newOtp[index - 1] = ''
      setOtp(newOtp)
    }

    // Handle arrow keys
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, length)
    
    if (!/^\d+$/.test(pastedData)) return

    const newOtp = [...otp]
    pastedData.split('').forEach((digit, i) => {
      if (i < length) {
        newOtp[i] = digit
      }
    })
    
    setOtp(newOtp)
    
    // Focus appropriate input
    const nextIndex = Math.min(pastedData.length, length - 1)
    inputRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="flex gap-2 sm:gap-3 justify-center" onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el
          }}
          type="text"
          inputMode="numeric"
          maxLength={index === 0 ? length : 1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          disabled={disabled}
          className="
            w-10 h-12 sm:w-12 sm:h-14
            text-center
            text-xl sm:text-2xl
            font-bold
            text-white
            bg-white/10
            backdrop-blur-sm
            border-2
            border-white/20
            rounded-xl
            focus:outline-none
            focus:ring-2
            focus:ring-saffron-400/50
            focus:border-saffron-400
            transition-all
            duration-200
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        />
      ))}
    </div>
  )
}

export default OTPInput
