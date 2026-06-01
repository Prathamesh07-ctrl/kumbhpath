import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const session = request.cookies.get('session')?.value

    if (!session) {
      return NextResponse.json({ authenticated: false, session: null })
    }

    return NextResponse.json({
      authenticated: true,
      session: { exists: true },
    })
  } catch (error) {
    console.error('Error checking session:', error)
    return NextResponse.json({ error: 'Failed to check session' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token, firebase_uid } = body

    if (!token || !firebase_uid) {
      return NextResponse.json(
        { error: 'Token and firebase_uid are required' },
        { status: 400 }
      )
    }

    const response = NextResponse.json({
      success: true,
      message: 'Session created',
    })

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax' as const,
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    }

    response.cookies.set('session', token, cookieOptions)
    response.cookies.set('firebase_uid', firebase_uid, cookieOptions)

    return response
  } catch (error) {
    console.error('Error creating session:', error)
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 })
  }
}

export async function DELETE() {
  try {
    const response = NextResponse.json({
      success: true,
      message: 'Session destroyed',
    })

    const clearOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax' as const,
      maxAge: 0,
      path: '/',
    }

    response.cookies.set('session', '', clearOptions)
    response.cookies.set('firebase_uid', '', clearOptions)

    return response
  } catch (error) {
    console.error('Error destroying session:', error)
    return NextResponse.json({ error: 'Failed to destroy session' }, { status: 500 })
  }
}
