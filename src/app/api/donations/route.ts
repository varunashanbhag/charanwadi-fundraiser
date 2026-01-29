import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    // Get public donations only
    const donations = await prisma.donation.findMany({
      where: {
        status: 'COMPLETED',
        isPublic: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
      skip: offset,
      select: {
        id: true,
        amount: true,
        displayName: true,
        message: true,
        createdAt: true,
      },
    })

    // Get total count
    const totalCount = await prisma.donation.count({
      where: {
        status: 'COMPLETED',
        isPublic: true,
      },
    })

    // Transform data
    const publicDonations = donations.map((d) => ({
      id: d.id,
      displayName: d.displayName || 'Well-wisher',
      amount: d.amount / 100, // Convert from paise to rupees
      message: d.message,
      createdAt: d.createdAt,
    }))

    return NextResponse.json({
      success: true,
      data: publicDonations,
      meta: {
        total: totalCount,
        limit,
        offset,
      },
    })
  } catch (error) {
    console.error('Get donations error:', error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: 'Failed to fetch donations',
        },
      },
      { status: 500 }
    )
  }
}
