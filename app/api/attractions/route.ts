import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    const where: any = {}

    if (type) {
      where.type = type
    }

    const attractions = await prisma.attraction.findMany({
      where,
      orderBy: {
        name: 'asc',
      },
    })

    return NextResponse.json(attractions)
  } catch (error) {
    console.error('❌ Error fetching attractions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch attractions' },
      { status: 500 }
    )
  }
}
