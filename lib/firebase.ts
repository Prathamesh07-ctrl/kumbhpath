import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'

/**
 * Read each NEXT_PUBLIC_* var directly so Next.js/Turbopack can inline them
 * at build time. Do NOT use process.env[key] — dynamic access is empty in the browser.
 */
function readFirebaseEnv() {
  return {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  }
}

function getFirebaseConfig() {
  const env = readFirebaseEnv()

  // Temporary debug — remove after confirming auth works
  if (typeof window !== 'undefined') {
    console.log('Firebase Config', {
      apiKey: env.apiKey,
      authDomain: env.authDomain,
      projectId: env.projectId,
      storageBucket: env.storageBucket,
      messagingSenderId: env.messagingSenderId,
      appId: env.appId,
    })
  }

  const missing: string[] = []
  if (!env.apiKey) missing.push('NEXT_PUBLIC_FIREBASE_API_KEY')
  if (!env.authDomain) missing.push('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN')
  if (!env.projectId) missing.push('NEXT_PUBLIC_FIREBASE_PROJECT_ID')
  if (!env.storageBucket) missing.push('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET')
  if (!env.messagingSenderId) missing.push('NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID')
  if (!env.appId) missing.push('NEXT_PUBLIC_FIREBASE_APP_ID')

  if (missing.length > 0) {
    throw new Error(
      `Missing Firebase env: ${missing.join(', ')}. Add them to .env.local and restart with: npm run dev:clean`
    )
  }

  const runtimeConfig = {
    apiKey: env.apiKey!,
    authDomain: env.authDomain!,
    projectId: env.projectId!,
    storageBucket: env.storageBucket!,
    messagingSenderId: env.messagingSenderId!,
    appId: env.appId!,
    ...(env.measurementId ? { measurementId: env.measurementId } : {}),
  }

  if (typeof window !== 'undefined') {
    console.log('Firebase initializeApp config', runtimeConfig)
  }

  return runtimeConfig
}

let firebaseApp: FirebaseApp | undefined
let firebaseAuth: Auth | undefined

function getFirebaseApp(): FirebaseApp {
  if (firebaseApp) return firebaseApp
  firebaseApp =
    getApps().length === 0 ? initializeApp(getFirebaseConfig()) : getApp()
  return firebaseApp
}

/**
 * Firebase Auth must only run in the browser (App Router client components).
 */
export function getFirebaseAuth(): Auth {
  if (typeof window === 'undefined') {
    throw new Error('Firebase Auth is only available in the browser')
  }
  if (!firebaseAuth) {
    firebaseAuth = getAuth(getFirebaseApp())
  }
  return firebaseAuth
}

export function isFirebaseConfigured(): boolean {
  const env = readFirebaseEnv()
  return Boolean(
    env.apiKey &&
      env.authDomain &&
      env.projectId &&
      env.storageBucket &&
      env.messagingSenderId &&
      env.appId
  )
}

export default getFirebaseApp
