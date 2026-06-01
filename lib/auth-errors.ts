/**
 * Firebase Authentication error codes and user-facing messages.
 * Used by auth.service and AuthProvider (toasts read Error.message from callers).
 */

export type AuthErrorCode =
  | 'auth/invalid-email'
  | 'auth/user-disabled'
  | 'auth/user-not-found'
  | 'auth/wrong-password'
  | 'auth/invalid-credential'
  | 'auth/invalid-login-credentials'
  | 'auth/email-already-in-use'
  | 'auth/weak-password'
  | 'auth/too-many-requests'
  | 'auth/operation-not-allowed'
  | 'auth/missing-email'
  | 'auth/missing-password'
  | 'auth/admin-restricted-operation'
  | 'unknown'

export type AuthToastType = 'error' | 'success' | 'info' | 'warning'

export const FIREBASE_EMAIL_PASSWORD_SETUP = `Enable Email/Password in Firebase Console:
1. Open https://console.firebase.google.com
2. Select project "kumbhpath-585b2"
3. Authentication → Sign-in method
4. Email/Password → Enable → Save`

const USER_MESSAGES: Record<string, string> = {
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled. Contact support.',
  'auth/user-not-found': 'No account found with this email. Sign up first.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Invalid email or password. Please check and try again.',
  'auth/invalid-login-credentials': 'Invalid email or password. Please check and try again.',
  'auth/email-already-in-use': 'An account already exists with this email. Try logging in.',
  'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait and try again later.',
  'auth/operation-not-allowed':
    'Email/Password sign-in is not enabled. In Firebase Console → Authentication → Sign-in method, enable Email/Password.',
  'auth/missing-email': 'Please enter your email address.',
  'auth/missing-password': 'Please enter your password.',
  'auth/admin-restricted-operation': 'This sign-in method is restricted. Check Firebase project settings.',
}

export class AuthServiceError extends Error {
  readonly code: AuthErrorCode
  readonly toastType: AuthToastType

  constructor(code: AuthErrorCode, message: string, toastType: AuthToastType = 'error') {
    super(message)
    this.name = 'AuthServiceError'
    this.code = code
    this.toastType = toastType
  }
}

export function getFirebaseAuthErrorCode(error: unknown): AuthErrorCode {
  const code = (error as { code?: string })?.code
  if (code && code in USER_MESSAGES) {
    return code as AuthErrorCode
  }
  if (code === 'auth/invalid-login-credentials') {
    return 'auth/invalid-login-credentials'
  }
  return 'unknown'
}

export function mapFirebaseAuthError(error: unknown, fallback: string): AuthServiceError {
  const err = error as { code?: string; message?: string }
  const code = getFirebaseAuthErrorCode(error)

  if (code !== 'unknown' && USER_MESSAGES[code]) {
    return new AuthServiceError(code, USER_MESSAGES[code])
  }

  return new AuthServiceError('unknown', err.message || fallback)
}

/** Dispatched on window for optional global toast listeners (AuthProvider). */
export const AUTH_TOAST_EVENT = 'kumbhpath:auth-toast'

export function dispatchAuthToast(message: string, type: AuthToastType = 'error'): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent(AUTH_TOAST_EVENT, {
      detail: { message, type },
    })
  )
}

export function parseAuthError(err: unknown, fallback: string): AuthServiceError {
  if (err instanceof AuthServiceError) return err
  return mapFirebaseAuthError(err, fallback)
}
