import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * GET /api/admin/stats
 * Returns admin dashboard statistics
 */
export async function GET(request: NextRequest) {
  try {
    // Get user from session/cookie and verify admin role
    // For now, returning stats (add auth middleware in production)

    const [
      totalUsers,
      totalBookings,
      activeBookings,
      completedBookings,
      totalRevenue,
      pendingPayments,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.booking.count(),
      prisma.booking.count({
        where: {
          status: {
            in: ['SEARCHING', 'CONFIRMED', 'IN_PROGRESS'],
          },
        },
      }),
      prisma.booking.count({
        where: {
          status: 'COMPLETED',
        },
      }),
      prisma.payment.aggregate({
        _sum: {
          amount: true,
        },
        where: {
          status: 'CAPTURED',
        },
      }),
      prisma.payment.count({
        where: {
          status: 'CREATED',
        },
      }),
    ])

    return NextResponse.json({
      totalUsers,
      totalBookings,
      activeBookings,
      completedBookings,
      totalRevenue: totalRevenue._sum.amount || 0,
      pendingPayments,
    })
  } catch (error) {
    console.error('❌ Error fetching admin stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    )
  }
}
