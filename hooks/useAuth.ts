/**
 * useAuth Custom Hook
 * 
 * Typed wrapper around the AuthContext for better developer experience.
 * Provides autocomplete and type safety when using authentication.
 * 
 * Usage:
 * const { user, loading, signInWithGoogle, logout } = useAuth()
 */

'use client'

import { useAuth as useAuthContext } from '@/providers/auth-provider'

// Re-export the hook from auth-provider
export const useAuth = useAuthContext

export default useAuth
