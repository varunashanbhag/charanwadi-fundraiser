import crypto from 'crypto'

export interface PaymentVerificationParams {
  razorpayOrderId: string
  razorpayPaymentId: string
  razorpaySignature: string
}

export function verifyPaymentSignature(params: PaymentVerificationParams): boolean {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = params

  const secret = process.env.RAZORPAY_KEY_SECRET
  if (!secret) {
    throw new Error('Razorpay key secret not configured')
  }

  const body = `${razorpayOrderId}|${razorpayPaymentId}`
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex')

  return expectedSignature === razorpaySignature
}

export function verifyWebhookSignature(body: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET
  if (!secret) {
    throw new Error('Razorpay webhook secret not configured')
  }

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex')

  return expectedSignature === signature
}
