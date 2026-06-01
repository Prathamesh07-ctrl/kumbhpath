/**
 * Temporary diagnostics for Phone OTP flow.
 * Remove after root cause is fixed.
 */

export type PhoneAuthStep =
  | '1_BUTTON_CLICK'
  | '2_RECAPTCHA_INIT_START'
  | '3_RECAPTCHA_INIT_SUCCESS'
  | '4_SIGN_IN_WITH_PHONE_START'
  | '5_OTP_SENT_SUCCESS'
  | 'E_RECAPTCHA_INIT_FAILURE'
  | 'E_OTP_SENT_FAILURE'

export interface FirebaseErrorShape {
  code?: string
  message?: string
  customData?: unknown
  stack?: string
}

export interface PhoneAuthDiagnostic {
  step: PhoneAuthStep
  code: string
  message: string
  firebaseMessage: string
  file: string
  line: string
  rootCause: string
  phoneMasked?: string
  extra?: Record<string, unknown>
}

const LOG_PREFIX = '[Phone Auth Diag]'

const ROOT_CAUSES: Record<string, string> = {
  'auth/operation-not-allowed':
    'Phone sign-in is disabled in Firebase Console → Authentication → Sign-in method → enable Phone.',
  'auth/invalid-phone-number':
    'Phone number is not valid E.164 format. Use +[country code][number], e.g. +919876543210.',
  'auth/missing-phone-number':
    'No phone number was provided to Firebase.',
  'auth/too-many-requests':
    'Firebase rate-limited this device/IP. Wait and retry, or use a test phone number in Firebase.',
  'auth/captcha-check-failed':
    'reCAPTCHA failed. Add localhost to Firebase authorized domains; ensure #recaptcha-container exists and verifier.render() ran.',
  'auth/quota-exceeded':
    'SMS quota exceeded for this Firebase project. Check Blaze plan / SMS limits.',
  'auth/app-not-authorized':
    'This app is not authorized for Firebase Auth. Add your domain (localhost) under Authentication → Settings → Authorized domains.',
  'auth/invalid-app-credential':
    'Invalid reCAPTCHA / app credential. Re-create verifier after render(); check API key restrictions in Google Cloud Console.',
  'auth/missing-app-credential':
    'reCAPTCHA verifier missing or not rendered before signInWithPhoneNumber.',
  'auth/network-request-failed':
    'Network error reaching Firebase. Check connectivity, ad blockers, and browser extensions.',
  'auth/internal-error':
    'Firebase internal error — often misconfigured Phone auth, billing, or reCAPTCHA Enterprise.',
  'auth/user-disabled':
    'This phone number’s user account is disabled in Firebase.',
  'recaptcha-container-missing':
    'DOM element #recaptcha-container not found on this page.',
  'firebase-env-missing':
    'NEXT_PUBLIC_FIREBASE_* variables missing or empty in .env.local (restart dev server after adding).',
  'unknown':
    'Unhandled error during phone OTP. See console group for full Firebase/stack details.',
}

export function maskPhone(phone: string): string {
  if (phone.length <= 4) return '****'
  return `${phone.slice(0, 3)}***${phone.slice(-2)}`
}

/** Parse caller file:line from stack (skip diagnostic frames). */
export function getCallerLocation(skipFrames = 3): { file: string; line: string } {
  const stack = new Error().stack ?? ''
  const lines = stack.split('\n').slice(skipFrames)
  for (const raw of lines) {
    const trimmed = raw.trim()
    // Webpack/Turbopack: at fn (path/file.ts:12:34)
    const paren = trimmed.match(/\(([^)]+):(\d+):(\d+)\)/)
    if (paren) {
      const path = paren[1]
      const file = path.includes('/') ? path.split('/').slice(-2).join('/') : path
      return { file, line: paren[2] }
    }
    // at path/file.ts:12:34
    const bare = trimmed.match(/at\s+(.+):(\d+):(\d+)/)
    if (bare && !bare[1].includes('phone-auth-diagnostics')) {
      const path = bare[1]
      const file = path.includes('/') ? path.split('/').slice(-2).join('/') : path
      return { file, line: bare[2] }
    }
  }
  return { file: 'unknown', line: '?' }
}

export function extractFirebaseError(error: unknown): FirebaseErrorShape {
  if (error && typeof error === 'object') {
    const e = error as FirebaseErrorShape & { name?: string }
    return {
      code: e.code,
      message: e.message,
      customData: e.customData,
      stack: e.stack,
    }
  }
  if (error instanceof Error) {
    return { code: 'unknown', message: error.message, stack: error.stack }
  }
  return { code: 'unknown', message: String(error) }
}

export function getPhoneAuthRootCause(code?: string, fallbackMessage?: string): string {
  if (code && ROOT_CAUSES[code]) return ROOT_CAUSES[code]
  if (fallbackMessage?.includes('recaptcha-container')) {
    return ROOT_CAUSES['recaptcha-container-missing']
  }
  if (fallbackMessage?.includes('Missing Firebase env')) {
    return ROOT_CAUSES['firebase-env-missing']
  }
  return ROOT_CAUSES.unknown
}

export function logPhoneAuthStep(
  step: PhoneAuthStep,
  meta?: Record<string, unknown>,
  source?: { file: string; line: string }
): void {
  const loc = source ?? getCallerLocation(3)
  const label = step.startsWith('E_') ? 'error' : 'info'
  const payload = { step, file: loc.file, line: loc.line, ...meta }
  if (label === 'error') {
    console.error(`${LOG_PREFIX} ${step}`, payload)
  } else {
    console.log(`${LOG_PREFIX} ${step}`, payload)
  }
}

export function buildPhoneAuthDiagnostic(
  step: PhoneAuthStep,
  error: unknown,
  source: { file: string; line: string },
  phoneNumber?: string
): PhoneAuthDiagnostic {
  const fb = extractFirebaseError(error)
  const code = fb.code ?? (error instanceof Error && error.message.includes('recaptcha-container')
    ? 'recaptcha-container-missing'
    : 'unknown')
  const firebaseMessage = fb.message ?? (error instanceof Error ? error.message : String(error))
  const rootCause = getPhoneAuthRootCause(code, firebaseMessage)

  return {
    step,
    code,
    message: formatDiagnosticForUi(code, firebaseMessage, source, rootCause),
    firebaseMessage,
    file: source.file,
    line: source.line,
    rootCause,
    ...(phoneNumber ? { phoneMasked: maskPhone(phoneNumber) } : {}),
    extra: { customData: fb.customData, stack: fb.stack },
  }
}

export function formatDiagnosticForUi(
  code: string,
  firebaseMessage: string,
  source: { file: string; line: string },
  rootCause: string
): string {
  return [
    `[${code}] ${firebaseMessage}`,
    `File: ${source.file}:${source.line}`,
    `Root cause: ${rootCause}`,
  ].join(' | ')
}

export function logPhoneAuthFailure(
  step: PhoneAuthStep,
  error: unknown,
  source: { file: string; line: string },
  phoneNumber?: string
): PhoneAuthDiagnostic {
  const diag = buildPhoneAuthDiagnostic(step, error, source, phoneNumber)
  console.groupCollapsed(`${LOG_PREFIX} FAILURE ${step} — ${diag.code}`)
  console.error('Firebase error code:', diag.code)
  console.error('Firebase error message:', diag.firebaseMessage)
  console.error('File:line:', `${diag.file}:${diag.line}`)
  console.error('Root cause:', diag.rootCause)
  if (diag.phoneMasked) console.error('Phone (masked):', diag.phoneMasked)
  console.error('Full error object:', error)
  if (diag.extra?.stack) console.error('Stack:', diag.extra.stack)
  console.groupEnd()
  return diag
}

/** Thrown to pages — message includes code, Firebase text, file:line, root cause. */
export class PhoneAuthDiagnosticError extends Error {
  readonly diagnostic: PhoneAuthDiagnostic

  constructor(diagnostic: PhoneAuthDiagnostic) {
    super(diagnostic.message)
    this.name = 'PhoneAuthDiagnosticError'
    this.diagnostic = diagnostic
  }
}

export function throwPhoneAuthDiagnostic(
  step: PhoneAuthStep,
  error: unknown,
  source: { file: string; line: string },
  phoneNumber?: string
): never {
  const diag = logPhoneAuthFailure(step, error, source, phoneNumber)
  throw new PhoneAuthDiagnosticError(diag)
}

export function logPhoneAuthSuccess(
  step: PhoneAuthStep,
  meta?: Record<string, unknown>,
  source?: { file: string; line: string }
): void {
  logPhoneAuthStep(step, meta, source)
}
