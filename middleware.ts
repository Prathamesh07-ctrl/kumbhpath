import { NextRequest, NextResponse } from 'next/server'

/** Auth middleware paused — frontend pages are public until Firebase integration. */
const DISABLED_ROUTES = ['/verify-otp']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (DISABLED_ROUTES.some((route) => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*|_next).*)',
  ],
}
