import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { createOrder } from '@/lib/razorpay/orders'
import { donationSchema } from '@/lib/utils/validation'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validation = donationSchema.safeParse({
      ...body,
      phone: body.phone || undefined,
      message: body.message || undefined,
    })

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid input',
            details: validation.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      )
    }

    const { amount, name, email, phone, message, isPublic } = validation.data

    // Find or create donor
    let donor = await prisma.donor.findFirst({
      where: { email },
    })

    if (!donor) {
      donor = await prisma.donor.create({
        data: {
          name,
          email,
          phone: phone || null,
        },
      })
    }

    // Create Razorpay order
    const order = await createOrder({
      amount,
      receipt: `donation_${Date.now()}`,
      notes: {
        donorId: donor.id,
        donorName: name,
        donorEmail: email,
      },
    })

    // Create pending donation
    const donation = await prisma.donation.create({
      data: {
        amount: Math.round(amount * 100), // Store in paise
        currency: 'INR',
        status: 'PENDING',
        razorpayOrderId: order.id,
        donorId: donor.id,
        message: message || null,
        isPublic,
        displayName: isPublic ? name : null,
      },
    })

    return NextResponse.json({
      success: true,
      data: {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        donationId: donation.id,
      },
    })
  } catch (error) {
    console.error('Create order error:', error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: 'Failed to create order',
        },
      },
      { status: 500 }
    )
  }
}
