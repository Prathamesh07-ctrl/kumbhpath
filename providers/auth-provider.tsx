'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User as FirebaseUser } from 'firebase/auth'
import type { AppUser } from '@/types/database'
import {
  signInWithGoogle as firebaseSignInWithGoogle,
  handleGoogleRedirectResult,
  signInWithEmail as firebaseSignInWithEmail,
  signUpWithEmail as firebaseSignUpWithEmail,
  resetPassword as firebaseResetPassword,
  signOut as firebaseSignOut,
  onAuthStateChange,
} from '@/services/auth.service'
import {
  syncUserViaApi,
  createSessionCookie,
  clearSessionCookie,
} from '@/lib/session'
import { parseAuthError } from '@/lib/auth-errors'

export interface AuthUser extends AppUser {
  firebase_user?: FirebaseUser | null
}

interface AuthContextType {
  user: AuthUser | null
  firebaseUser: FirebaseUser | null
  currentUser: AuthUser | null  // alias for user
  databaseUser: AuthUser | null  // alias for user
  loading: boolean
  isAuthenticated: boolean
  error: string | null
  signInWithEmail: (email: string, password: string) => Promise<void>
  signUpWithEmail: (
    email: string,
    password: string,
    displayName?: string
  ) => Promise<void>
  resetPassword: (email: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    // Handle Google redirect result on mount
    const checkRedirect = async () => {
      try {
        const result = await handleGoogleRedirectResult()
        if (result?.user && !cancelled) {
          console.log('✅ Google redirect result processed:', result.user.email)
        }
      } catch (error) {
        console.error('❌ Error getting redirect result:', error)
      }
    }

    checkRedirect()

    const unsubscribe = onAuthStateChange(async (nextFirebaseUser) => {
      if (cancelled) return
      setFirebaseUser(nextFirebaseUser)

      if (nextFirebaseUser) {
        try {
          const dbUser = await syncUserViaApi(nextFirebaseUser)
          await createSessionCookie(nextFirebaseUser)
          if (!cancelled) {
            setUser({ ...dbUser, firebase_user: nextFirebaseUser })
            setError(null)
          }
        } catch (err) {
          console.error('Failed to sync user to database:', err)
          if (!cancelled) {
            setError('Failed to sync user data')
            setUser({
              id: '',
              name: nextFirebaseUser.displayName,
              email: nextFirebaseUser.email,
              phone: nextFirebaseUser.phoneNumber,
              role: 'TOURIST',
              authProvider: 'EMAIL',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
              firebase_user: nextFirebaseUser,
            })
          }
        }
      } else {
        setUser(null)
        try {
          await clearSessionCookie()
        } catch (err) {
          console.error('Failed to clear session cookie:', err)
        }
      }

      if (!cancelled) setLoading(false)
    })

    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [])

  const signInWithEmail = async (email: string, password: string) => {
    try {
      setError(null)
      setLoading(true)
      await firebaseSignInWithEmail(email, password)
    } catch (err: unknown) {
      const authError = parseAuthError(err, 'Failed to sign in')
      setError(authError.message)
      setLoading(false)
      throw authError
    }
  }

  const signUpWithEmail = async (
    email: string,
    password: string,
    displayName?: string
  ) => {
    try {
      setError(null)
      setLoading(true)
      await firebaseSignUpWithEmail(email, password, displayName)
    } catch (err: unknown) {
      const authError = parseAuthError(err, 'Failed to create account')
      setError(authError.message)
      setLoading(false)
      throw authError
    }
  }

  const resetPassword = async (email: string) => {
    try {
      setError(null)
      setLoading(true)
      await firebaseResetPassword(email)
      setError(null)
    } catch (err: unknown) {
      const authError = parseAuthError(err, 'Failed to send reset email')
      setError(authError.message)
      throw authError
    } finally {
      setLoading(false)
    }
  }

  const signInWithGoogle = async () => {
    try {
      setError(null)
      setLoading(true)
      await firebaseSignInWithGoogle()
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to sign in with Google'
      setError(message)
      setLoading(false)
      throw err
    }
  }

  const logout = async () => {
    try {
      setError(null)
      setLoading(true)
      await clearSessionCookie()
      await firebaseSignOut()
      setUser(null)
      setFirebaseUser(null)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to sign out'
      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const clearError = () => setError(null)

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        currentUser: user,
        databaseUser: user,
        loading,
        isAuthenticated: !!user,
        error,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        signInWithGoogle,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
