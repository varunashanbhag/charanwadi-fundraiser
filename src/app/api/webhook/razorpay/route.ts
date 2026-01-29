import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { verifyWebhookSignature } from '@/lib/razorpay/verify'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('x-razorpay-signature')

    if (!signature) {
      return NextResponse.json(
        { success: false, error: 'Missing signature' },
        { status: 400 }
      )
    }

    // Verify webhook signature
    const isValid = verifyWebhookSignature(body, signature)

    if (!isValid) {
      console.error('Invalid webhook signature')
      return NextResponse.json(
        { success: false, error: 'Invalid signature' },
        { status: 400 }
      )
    }

    const event = JSON.parse(body)

    // Handle different event types
    switch (event.event) {
      case 'payment.captured': {
        const payment = event.payload.payment.entity
        const orderId = payment.order_id

        // Find donation by order ID
        const donation = await prisma.donation.findUnique({
          where: { razorpayOrderId: orderId },
        })

        if (donation && donation.status !== 'COMPLETED') {
          await prisma.donation.update({
            where: { id: donation.id },
            data: {
              status: 'COMPLETED',
              razorpayPaymentId: payment.id,
              completedAt: new Date(),
            },
          })
        }

        break
      }

      case 'payment.failed': {
        const payment = event.payload.payment.entity
        const orderId = payment.order_id

        const donation = await prisma.donation.findUnique({
          where: { razorpayOrderId: orderId },
        })

        if (donation && donation.status === 'PENDING') {
          await prisma.donation.update({
            where: { id: donation.id },
            data: { status: 'FAILED' },
          })
        }

        break
      }

      case 'refund.processed': {
        const refund = event.payload.refund.entity
        const paymentId = refund.payment_id

        const donation = await prisma.donation.findUnique({
          where: { razorpayPaymentId: paymentId },
        })

        if (donation) {
          await prisma.donation.update({
            where: { id: donation.id },
            data: { status: 'REFUNDED' },
          })
        }

        break
      }

      default:
        console.log('Unhandled webhook event:', event.event)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { success: false, error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
