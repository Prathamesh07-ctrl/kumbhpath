import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'

export async function getAuthenticatedUser() {
  const cookieStore = await cookies()
  const firebaseUid = cookieStore.get('firebase_uid')?.value

  if (!firebaseUid) {
    return null
  }

  return prisma.user.findUnique({
    where: { firebase_uid: firebaseUid },
  })
}
