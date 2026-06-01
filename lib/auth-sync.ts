import { prisma } from '@/lib/prisma'
import type { User as FirebaseUser } from 'firebase/auth'

export interface DatabaseUser {
  id: string
  name: string | null
  email: string | null
  phone: string | null
  role: 'TOURIST' | 'DRIVER' | 'ADMIN'
  authProvider: 'GOOGLE' | 'EMAIL' | 'PHONE'
  createdAt: Date
  updatedAt: Date
}

/**
 * Syncs a Firebase-authenticated user to the PostgreSQL database.
 * Creates a new user record if one doesn't exist, or updates the existing one.
 */
export async function syncUserToDatabase(firebaseUser: FirebaseUser): Promise<DatabaseUser> {
  const { uid, email, phoneNumber, displayName, providerData } = firebaseUser

  // Determine auth provider
  const provider = providerData[0]?.providerId || 'password'
  const authProvider = provider.includes('google')
    ? 'GOOGLE'
    : provider.includes('phone')
    ? 'PHONE'
    : 'EMAIL'

  try {
    // Upsert user by email or phone
    const dbUser = await prisma.user.upsert({
      where: {
        email: email || undefined,
        phone: phoneNumber || undefined,
      },
      update: {
        name: displayName || undefined,
        email: email || undefined,
        phone: phoneNumber || undefined,
        authProvider,
        updatedAt: new Date(),
      },
      create: {
        name: displayName || null,
        email: email || null,
        phone: phoneNumber || null,
        role: 'TOURIST',
        authProvider,
      },
    })

    console.log(`✅ User synced to database: ${dbUser.id} (${dbUser.email || dbUser.phone})`)
    return dbUser as DatabaseUser
  } catch (error) {
    console.error('❌ Error syncing user to database:', error)
    throw new Error('Failed to sync user to database')
  }
}

/**
 * Retrieves a database user by email or phone
 */
export async function getDatabaseUser(email?: string | null, phone?: string | null): Promise<DatabaseUser | null> {
  if (!email && !phone) return null

  const user = await prisma.user.findFirst({
    where: {
      OR: [
        { email: email || undefined },
        { phone: phone || undefined },
      ],
    },
  })

  return user as DatabaseUser | null
}
