import type { User as FirebaseUser } from 'firebase/auth'
import type { AppUser } from '@/types/database'

export type { AppUser }

export async function syncUserViaApi(firebaseUser: FirebaseUser): Promise<AppUser> {
  const response = await fetch('/api/auth/sync-user', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firebase_uid: firebaseUser.uid,
      display_name: firebaseUser.displayName,
      email: firebaseUser.email,
      phone: firebaseUser.phoneNumber,
      photo_url: firebaseUser.photoURL,
    }),
  })

  const data = await response.json()

  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Failed to sync user')
  }

  return data.user as AppUser
}

export async function createSessionCookie(
  firebaseUser: FirebaseUser
): Promise<void> {
  const token = await firebaseUser.getIdToken()
  const response = await fetch('/api/auth/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, firebase_uid: firebaseUser.uid }),
  })

  if (!response.ok) {
    throw new Error('Failed to create session')
  }
}

export async function clearSessionCookie(): Promise<void> {
  await fetch('/api/auth/session', { method: 'DELETE' })
}

export function getPostLoginRedirect(searchParams: URLSearchParams): string {
  const redirect = searchParams.get('redirect')
  if (redirect && redirect.startsWith('/') && !redirect.startsWith('//')) {
    return redirect
  }
  return '/dashboard'
}
