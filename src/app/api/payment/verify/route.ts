import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { verifyPaymentSignature } from '@/lib/razorpay/verify'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, donationId } = body

    // Validate required fields
    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !donationId) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Missing required fields',
          },
        },
        { status: 400 }
      )
    }

    // Verify signature
    const isValid = verifyPaymentSignature({
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    })

    if (!isValid) {
      // Update donation as failed
      await prisma.donation.update({
        where: { id: donationId },
        data: { status: 'FAILED' },
      })

      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'INVALID_SIGNATURE',
            message: 'Payment verification failed',
          },
        },
        { status: 400 }
      )
    }

    // Update donation as completed
    const donation = await prisma.donation.update({
      where: { id: donationId },
      data: {
        status: 'COMPLETED',
        razorpayPaymentId,
        razorpaySignature,
        completedAt: new Date(),
      },
      include: {
        donor: true,
      },
    })

    // TODO: Send confirmation email
    // await sendDonationConfirmationEmail(donation)

    return NextResponse.json({
      success: true,
      data: {
        donationId: donation.id,
        amount: donation.amount / 100, // Convert from paise
        status: donation.status,
      },
    })
  } catch (error) {
    console.error('Verify payment error:', error)
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: 'Failed to verify payment',
        },
      },
      { status: 500 }
    )
  }
}
