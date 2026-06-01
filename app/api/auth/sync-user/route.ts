import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firebase_uid, display_name, email, phone, photo_url } = body

    if (!firebase_uid) {
      return NextResponse.json(
        { error: 'firebase_uid is required' },
        { status: 400 }
      )
    }

    // Determine auth provider based on available fields
    const authProvider = email ? 'GOOGLE' : phone ? 'PHONE' : 'EMAIL'

    // Upsert user by firebase_uid, email, or phone
    const user = await prisma.user.upsert({
      where: {
        email: email || undefined,
        phone: phone || undefined,
      },
      update: {
        name: display_name || undefined,
        email: email || undefined,
        phone: phone || undefined,
        authProvider,
        updatedAt: new Date(),
      },
      create: {
        name: display_name || null,
        email: email || null,
        phone: phone || null,
        role: 'TOURIST',
        authProvider,
      },
    })

    console.log(`✅ User synced: ${user.id} (${user.email || user.phone})`)

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        firebase_uid: firebase_uid,
        email: user.email,
        phone: user.phone,
        display_name: user.name,
        photo_url: photo_url,
        role: user.role,
        created_at: user.createdAt.toISOString(),
        updated_at: user.updatedAt.toISOString(),
      },
    })
  } catch (error) {
    console.error('❌ Error syncing user:', error)
    return NextResponse.json(
      { error: 'Failed to sync user', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
