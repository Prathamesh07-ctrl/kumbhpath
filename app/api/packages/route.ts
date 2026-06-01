import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const createPackageSchema = z.object({
  name: z.string().min(3),
  slug: z.string().min(3),
  category: z.enum(['SPIRITUAL', 'HERITAGE', 'NATURE', 'WINE', 'FESTIVAL']),
  description: z.any(),
  highlights: z.array(z.string()),
  inclusions: z.array(z.string()),
  pricePerPerson: z.number().positive(),
  images: z.array(z.string()),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  duration: z.string(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const maxPrice = searchParams.get('maxPrice')

    const where: any = { isActive: true }

    if (category) {
      where.category = category
    }

    if (maxPrice) {
      where.pricePerPerson = { lte: parseInt(maxPrice) }
    }

    const packages = await prisma.tourPackage.findMany({
      where,
      orderBy: [
        { isFeatured: 'desc' },
        { createdAt: 'desc' },
      ],
    })

    return NextResponse.json(packages)
  } catch (error) {
    console.error('❌ Error fetching packages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch packages' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Add admin authentication check here
    
    const body = await request.json()
    const validated = createPackageSchema.parse(body)

    const pkg = await prisma.tourPackage.create({
      data: validated,
    })

    return NextResponse.json(pkg, { status: 201 })
  } catch (error) {
    console.error('❌ Error creating package:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create package' },
      { status: 500 }
    )
  }
}
