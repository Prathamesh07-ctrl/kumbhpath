import {
  RecaptchaVerifier,
  type ConfirmationResult,
} from 'firebase/auth'
import { getFirebaseAuth } from '@/lib/firebase'
import {
  logPhoneAuthStep,
  logPhoneAuthSuccess,
  throwPhoneAuthDiagnostic,
} from '@/lib/phone-auth-diagnostics'

const RECAPTCHA_CONTAINER_ID = 'recaptcha-container'

let pendingConfirmation: ConfirmationResult | null = null

export function setPhoneConfirmationResult(result: ConfirmationResult): void {
  pendingConfirmation = result
  if (typeof window !== 'undefined') {
    ;(window as Window & { confirmationResult?: ConfirmationResult }).confirmationResult =
      result
  }
  console.log('[Phone Auth] confirmationResult stored')
}

export function getPhoneConfirmationResult(): ConfirmationResult | null {
  const fromMemory = pendingConfirmation
  const fromWindow =
    typeof window !== 'undefined'
      ? (window as Window & { confirmationResult?: ConfirmationResult })
          .confirmationResult
      : null
  const result = fromMemory ?? fromWindow ?? null
  console.log('[Phone Auth] getPhoneConfirmationResult', { found: Boolean(result) })
  return result
}

export function clearPhoneConfirmationResult(): void {
  pendingConfirmation = null
  if (typeof window !== 'undefined') {
    delete (window as Window & { confirmationResult?: ConfirmationResult })
      .confirmationResult
  }
}

export async function clearRecaptchaVerifier(): Promise<void> {
  const existing = (
    window as Window & { recaptchaVerifier?: RecaptchaVerifier }
  ).recaptchaVerifier
  if (existing) {
    try {
      console.log('[Phone Auth] Clearing existing reCAPTCHA verifier')
      existing.clear()
    } catch (err) {
      console.warn('[Phone Auth] reCAPTCHA clear error', err)
    }
    delete (window as Window & { recaptchaVerifier?: RecaptchaVerifier })
      .recaptchaVerifier
  }
}

/**
 * Create invisible reCAPTCHA and render it before signInWithPhoneNumber.
 * Firebase Phone Auth requires the widget to be rendered in the DOM first.
 */
export async function createAndRenderRecaptcha(
  containerId: string = RECAPTCHA_CONTAINER_ID
): Promise<RecaptchaVerifier> {
  const source = { file: 'lib/phone-auth.ts', line: '60' }
  logPhoneAuthStep('2_RECAPTCHA_INIT_START', { containerId }, source)

  try {
    await clearRecaptchaVerifier()

    const container = document.getElementById(containerId)
    if (!container) {
      throw new Error(
        `reCAPTCHA container "#${containerId}" not found. Ensure <div id="${containerId}" /> is in the DOM.`
      )
    }

    const auth = getFirebaseAuth()
    logPhoneAuthStep(
      '2_RECAPTCHA_INIT_START',
      { phase: 'RecaptchaVerifier constructor', app: auth.app.name, projectId: auth.app.options.projectId },
      { file: 'lib/phone-auth.ts', line: '79' }
    )

    const verifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {
        console.log('[Phone Auth Diag] reCAPTCHA solved (callback)')
      },
      'expired-callback': () => {
        console.warn('[Phone Auth Diag] reCAPTCHA expired — create a new verifier')
      },
    })

    logPhoneAuthStep('2_RECAPTCHA_INIT_START', { phase: 'verifier.render()' }, { file: 'lib/phone-auth.ts', line: '90' })
    const widgetId = await verifier.render()

    ;(window as Window & { recaptchaVerifier?: RecaptchaVerifier }).recaptchaVerifier =
      verifier

    logPhoneAuthSuccess('3_RECAPTCHA_INIT_SUCCESS', { widgetId, containerId }, { file: 'lib/phone-auth.ts', line: '96' })
    return verifier
  } catch (error: unknown) {
    throwPhoneAuthDiagnostic('E_RECAPTCHA_INIT_FAILURE', error, { file: 'lib/phone-auth.ts', line: '98' })
  }
}

export { RECAPTCHA_CONTAINER_ID }
