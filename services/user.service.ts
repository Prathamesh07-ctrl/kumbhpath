import { prisma } from '@/lib/prisma'
import type { User as FirebaseUser } from 'firebase/auth'

export interface UserData {
  firebase_uid: string
  display_name?: string | null
  email?: string | null
  phone?: string | null
  photo_url?: string | null
}

export const syncUserToDatabase = async (firebaseUser: FirebaseUser) => {
  const existingUser = await getUserByFirebaseUid(firebaseUser.uid)

  if (existingUser) {
    return updateUser(existingUser.id, {
      display_name: firebaseUser.displayName,
      email: firebaseUser.email,
      phone: firebaseUser.phoneNumber,
      photo_url: firebaseUser.photoURL,
    })
  }

  return createUser({
    firebase_uid: firebaseUser.uid,
    display_name: firebaseUser.displayName,
    email: firebaseUser.email,
    phone: firebaseUser.phoneNumber,
    photo_url: firebaseUser.photoURL,
  })
}

export const getUserByFirebaseUid = async (uid: string) => {
  return prisma.user.findUnique({ where: { firebase_uid: uid } })
}

export const getUserById = async (id: string) => {
  return prisma.user.findUnique({ where: { id } })
}

export const createUser = async (data: UserData) => {
  try {
    return await prisma.user.create({ data })
  } catch (error: unknown) {
    const prismaError = error as { code?: string }
    if (prismaError.code === 'P2002') {
      throw new Error('User with this email or phone already exists')
    }
    throw new Error('Failed to create user')
  }
}

export const updateUser = async (id: string, data: Partial<UserData>) => {
  return prisma.user.update({ where: { id }, data })
}
