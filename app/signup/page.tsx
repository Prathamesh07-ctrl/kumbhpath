'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { GlassCard } from '@/components/auth-ui/GlassCard'
import { Button } from '@/components/auth-ui/Button'
import { Input } from '@/components/auth-ui/Input'
import { ToastContainer, ToastType } from '@/components/auth-ui/Toast'
import { ArrowRight, Mail, Lock, User } from 'lucide-react'
import { validateSignUpForm } from '@/lib/auth-validation'

export default function SignupPage() {
  const router = useRouter()
  const { signUpWithEmail, signInWithGoogle, loading, error, user, clearError } =
    useAuth()

  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [toasts, setToasts] = useState<
    Array<{ id: string; message: string; type: ToastType }>
  >([])

  useEffect(() => {
    if (user) {
      router.push('/dashboard')
    }
  }, [user, router])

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

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const errors = validateSignUpForm({ email, password, confirmPassword })
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    try {
      await signUpWithEmail(email, password, displayName.trim() || undefined)
      addToast('Account created successfully!', 'success')
    } catch (err: unknown) {
      addToast(
        err instanceof Error ? err.message : 'Failed to create account',
        'error'
      )
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle()
      addToast('Account created successfully!', 'success')
    } catch (err: unknown) {
      addToast(
        err instanceof Error ? err.message : 'Failed to create account',
        'error'
      )
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-saffron-900 via-orange-900 to-amber-900">
        <div className="absolute top-0 left-0 w-96 h-96 bg-saffron-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-3xl" />
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <GlassCard variant="accent" className="w-full max-w-md p-8 sm:p-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-saffron-300 to-gold-300 mb-3">
            Join KumbhPath
          </h1>
          <p className="text-white/70 text-sm sm:text-base">
            Begin your spiritual journey today
          </p>
        </div>

        <form onSubmit={handleEmailSignUp} className="space-y-4 mb-6">
          <Input
            type="text"
            label="Full name (optional)"
            placeholder="Your name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            icon={<User size={18} />}
            autoComplete="name"
          />
          <Input
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }))
            }}
            icon={<Mail size={18} />}
            error={fieldErrors.email}
            autoComplete="email"
          />
          <Input
            type="password"
            label="Password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (fieldErrors.password)
                setFieldErrors((p) => ({ ...p, password: '' }))
            }}
            icon={<Lock size={18} />}
            error={fieldErrors.password}
            autoComplete="new-password"
          />
          <Input
            type="password"
            label="Confirm password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              if (fieldErrors.confirmPassword)
                setFieldErrors((p) => ({ ...p, confirmPassword: '' }))
            }}
            icon={<Lock size={18} />}
            error={fieldErrors.confirmPassword}
            autoComplete="new-password"
          />
          <Button type="submit" variant="primary" loading={loading} className="w-full">
            Create account <ArrowRight size={18} />
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/20" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 text-white/60 bg-transparent backdrop-blur-xl">
              or continue with
            </span>
          </div>
        </div>

        <Button
          variant="google"
          onClick={handleGoogleSignIn}
          loading={loading}
          className="w-full"
          type="button"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Sign up with Google
        </Button>

        <p className="mt-8 text-center text-white/60 text-sm">
          Already have an account?{' '}
          <Link
            href="/login"
            className="text-saffron-300 hover:text-saffron-200 font-medium transition-colors"
          >
            Log in
          </Link>
        </p>

        {error && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-400/30 rounded-xl text-red-300 text-sm text-center">
            {error}
          </div>
        )}
      </GlassCard>

      <div className="absolute bottom-4 text-center text-white/40 text-xs">
        <p>© 2024 KumbhPath. All rights reserved.</p>
      </div>
    </div>
  )
}
