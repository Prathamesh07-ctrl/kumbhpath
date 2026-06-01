/**
 * Authentication Service
 * 
 * This service handles all Firebase authentication operations including:
 * - Google Sign-In
 * - Email / Password
 * - Sign Out
 * - User state management
 * 
 * All functions return promises and handle errors gracefully.
 */

import {
  GoogleAuthProvider,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
  UserCredential,
} from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase'
import {
  mapFirebaseAuthError,
  type AuthServiceError,
  FIREBASE_EMAIL_PASSWORD_SETUP,
} from '@/lib/auth-errors'

function handleEmailAuthError(
  error: unknown,
  fallback: string,
  operation: 'sign-in' | 'sign-up' | 'password-reset'
): AuthServiceError {
  const authError = mapFirebaseAuthError(error, fallback)
  console.error(`[Email Auth] ${operation} failed`, {
    code: authError.code,
    message: authError.message,
  })
  if (authError.code === 'auth/operation-not-allowed') {
    console.warn(FIREBASE_EMAIL_PASSWORD_SETUP)
  }
  return authError
}

/**
 * Sign in with email and password
 */
/** Login — Firebase signInWithEmailAndPassword */
export const signInWithEmail = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  try {
    return await signInWithEmailAndPassword(
      getFirebaseAuth(),
      email.trim(),
      password
    )
  } catch (error: unknown) {
    throw handleEmailAuthError(error, 'Failed to sign in', 'sign-in')
  }
}

/**
 * Create account with email and password
 */
/** Signup — Firebase createUserWithEmailAndPassword */
export const signUpWithEmail = async (
  email: string,
  password: string,
  displayName?: string
): Promise<UserCredential> => {
  try {
    const credential = await createUserWithEmailAndPassword(
      getFirebaseAuth(),
      email.trim(),
      password
    )
    if (displayName?.trim()) {
      await updateProfile(credential.user, { displayName: displayName.trim() })
    }
    return credential
  } catch (error: unknown) {
    throw handleEmailAuthError(error, 'Failed to create account', 'sign-up')
  }
}

/**
 * Send password reset email
 */
export const resetPassword = async (email: string): Promise<void> => {
  try {
    await sendPasswordResetEmail(getFirebaseAuth(), email.trim())
  } catch (error: unknown) {
    throw handleEmailAuthError(error, 'Failed to send reset email', 'password-reset')
  }
}

/**
 * Sign in with Google using redirect (works better on localhost)
 * @returns Promise<void> - Redirects to Google auth page
 */
export const signInWithGoogle = async (): Promise<void> => {
  try {
    const provider = new GoogleAuthProvider()
    
    // Optional: Add custom parameters
    provider.setCustomParameters({
      prompt: 'select_account',
    })
    
    // Use redirect instead of popup (avoids security warnings on localhost)
    await signInWithRedirect(getFirebaseAuth(), provider)
  } catch (error: any) {
    console.error('Google Sign-In Error:', error)
    
    if (error.code === 'auth/popup-closed-by-user') {
      throw new Error('Sign-in cancelled by user')
    }
    if (error.code === 'auth/popup-blocked') {
      throw new Error('Popup blocked by browser. Please allow popups for this site.')
    }
    
    throw new Error(error.message || 'Failed to sign in with Google')
  }
}

/**
 * Handle redirect result after Google sign-in
 * @returns Promise<UserCredential | null> - User credential if redirect was successful
 */
export const handleGoogleRedirectResult = async (): Promise<UserCredential | null> => {
  try {
    const result = await getRedirectResult(getFirebaseAuth())
    return result
  } catch (error: any) {
    console.error('Google Redirect Result Error:', error)
    return null
  }
}

/**
 * Sign out current user
 */
export const signOut = async (): Promise<void> => {
  try {
    await firebaseSignOut(getFirebaseAuth())
  } catch (error: any) {
    console.error('Sign Out Error:', error)
    throw new Error(error.message || 'Failed to sign out')
  }
}

/**
 * Get current authenticated user
 * @returns User | null - Current Firebase user or null
 */
export const getCurrentUser = (): User | null => {
  return getFirebaseAuth().currentUser
}

/**
 * Subscribe to authentication state changes
 * @param callback - Function to call when auth state changes
 * @returns Unsubscribe function
 */
export const onAuthStateChange = (
  callback: (user: User | null) => void
): (() => void) => {
  if (typeof window === 'undefined') {
    return () => {}
  }
  return onAuthStateChanged(getFirebaseAuth(), callback)
}
