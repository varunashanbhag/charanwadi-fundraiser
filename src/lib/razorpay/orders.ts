import { getRazorpay } from './client'

export interface CreateOrderParams {
  amount: number // in rupees
  currency?: string
  receipt?: string
  notes?: Record<string, string>
}

export interface RazorpayOrder {
  id: string
  entity: string
  amount: number
  amount_paid: number
  amount_due: number
  currency: string
  receipt: string
  status: string
  created_at: number
}

export async function createOrder(params: CreateOrderParams): Promise<RazorpayOrder> {
  const { amount, currency = 'INR', receipt, notes } = params

  // Convert rupees to paise
  const amountInPaise = Math.round(amount * 100)

  const order = await getRazorpay().orders.create({
    amount: amountInPaise,
    currency,
    receipt: receipt || `rcpt_${Date.now()}`,
    notes,
  })

  return order as RazorpayOrder
}
