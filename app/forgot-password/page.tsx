'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { GlassCard } from '@/components/auth-ui/GlassCard'
import { Button } from '@/components/auth-ui/Button'
import { Input } from '@/components/auth-ui/Input'
import { ToastContainer, ToastType } from '@/components/auth-ui/Toast'
import { ArrowLeft, Mail, ArrowRight } from 'lucide-react'
import { validateEmail } from '@/lib/auth-validation'

export default function ForgotPasswordPage() {
  const { resetPassword, loading, error, clearError } = useAuth()
  const [email, setEmail] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [sent, setSent] = useState(false)
  const [toasts, setToasts] = useState<
    Array<{ id: string; message: string; type: ToastType }>
  >([])

  useEffect(() => {
    clearError()
  }, [clearError])

  const addToast = (message: string, type: ToastType) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts((prev) => [...prev, { id, message, type }])
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const emailError = validateEmail(email)
    if (emailError) {
      setFieldError(emailError)
      return
    }
    setFieldError('')

    try {
      await resetPassword(email)
      setSent(true)
      addToast('Password reset email sent. Check your inbox.', 'success')
    } catch (err: unknown) {
      addToast(
        err instanceof Error ? err.message : 'Failed to send reset email',
        'error'
      )
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-saffron-900 via-orange-900 to-amber-900">
        <div className="absolute top-0 left-0 w-96 h-96 bg-saffron-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <GlassCard variant="accent" className="w-full max-w-md p-8 sm:p-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-saffron-300 to-gold-300 mb-3">
            Reset password
          </h1>
          <p className="text-white/70 text-sm sm:text-base">
            {sent
              ? 'If an account exists for this email, you will receive a reset link shortly.'
              : 'Enter your email and we will send you a reset link.'}
          </p>
        </div>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              label="Email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (fieldError) setFieldError('')
              }}
              icon={<Mail size={18} />}
              error={fieldError}
              autoComplete="email"
            />
            <Button type="submit" variant="primary" loading={loading} className="w-full">
              Send reset link <ArrowRight size={18} />
            </Button>
          </form>
        ) : (
          <Button
            variant="primary"
            className="w-full"
            type="button"
            onClick={() => setSent(false)}
          >
            Send again
          </Button>
        )}

        <Link
          href="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-saffron-300 hover:text-saffron-200 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to login
        </Link>

        {error && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-400/30 rounded-xl text-red-300 text-sm text-center">
            {error}
          </div>
        )}
      </GlassCard>
    </div>
  )
}
