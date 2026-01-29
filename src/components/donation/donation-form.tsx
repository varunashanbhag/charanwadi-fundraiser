'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { useParams } from 'next/navigation'
import { donationSchema, type DonationFormData } from '@/lib/utils/validation'
import { formatCurrency } from '@/lib/utils/format'

const QUICK_AMOUNTS = [101, 501, 1001, 5001]

interface DonationFormProps {
  razorpayKeyId: string
}

export default function DonationForm({ razorpayKeyId }: DonationFormProps) {
  const t = useTranslations('donation')
  const tValidation = useTranslations('validation')
  const params = useParams()
  const locale = params.locale as string

  const [formData, setFormData] = useState({
    amount: '',
    name: '',
    email: '',
    phone: '',
    message: '',
    isPublic: true,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    setFormData((prev) => ({ ...prev, [name]: newValue }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleQuickAmount = (amount: number) => {
    setFormData((prev) => ({ ...prev, amount: amount.toString() }))
    if (errors.amount) {
      setErrors((prev) => ({ ...prev, amount: '' }))
    }
  }

  const validateForm = (): boolean => {
    const data = {
      ...formData,
      amount: parseFloat(formData.amount) || 0,
      phone: formData.phone || undefined,
      message: formData.message || undefined,
    }

    const result = donationSchema.safeParse(data)

    if (!result.success) {
      const newErrors: Record<string, string> = {}
      for (const issue of result.error.issues) {
        const path = issue.path[0] as string
        newErrors[path] = issue.message
      }
      setErrors(newErrors)
      return false
    }

    setErrors({})
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      // Create order
      const orderResponse = await fetch('/api/payment/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parseFloat(formData.amount),
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          message: formData.message || null,
          isPublic: formData.isPublic,
        }),
      })

      const orderData = await orderResponse.json()

      if (!orderData.success) {
        throw new Error(orderData.error?.message || 'Failed to create order')
      }

      // Load Razorpay
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      document.body.appendChild(script)

      script.onload = () => {
        const options = {
          key: razorpayKeyId,
          amount: orderData.data.amount,
          currency: orderData.data.currency,
          name: 'Charanvadi Temple',
          description: 'Temple Construction Donation',
          order_id: orderData.data.orderId,
          prefill: {
            name: formData.name,
            email: formData.email,
            contact: formData.phone || '',
          },
          theme: {
            color: '#FF6B00',
          },
          handler: async function (response: any) {
            // Verify payment
            const verifyResponse = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                donationId: orderData.data.donationId,
              }),
            })

            const verifyData = await verifyResponse.json()

            if (verifyData.success) {
              // Redirect to success page
              window.location.href = `/${locale}/success?payment_id=${response.razorpay_payment_id}&amount=${formData.amount}`
            } else {
              alert('Payment verification failed. Please contact support.')
            }
          },
          modal: {
            ondismiss: function () {
              setIsLoading(false)
            },
          },
        }

        const rzp = new (window as any).Razorpay(options)
        rzp.open()
      }
    } catch (error) {
      console.error('Payment error:', error)
      setIsLoading(false)
      alert('Something went wrong. Please try again.')
    }
  }

  return (
    <section id="donate" className="py-16 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card border-2 border-saffron-100">
          <h2 className="section-title text-center">{t('title')}</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('amount')} *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                  ₹
                </span>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder={t('amountPlaceholder')}
                  className={`input-field pl-8 ${errors.amount ? 'input-error' : ''}`}
                  min="1"
                  max="1000000"
                />
              </div>
              {errors.amount && (
                <p className="mt-1 text-sm text-red-500">{errors.amount}</p>
              )}

              {/* Quick amounts */}
              <div className="mt-3">
                <p className="text-sm text-gray-500 mb-2">{t('suggested')}</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_AMOUNTS.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => handleQuickAmount(amount)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        formData.amount === amount.toString()
                          ? 'bg-saffron-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {formatCurrency(amount)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('name')} *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t('namePlaceholder')}
                className={`input-field ${errors.name ? 'input-error' : ''}`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('email')} *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t('emailPlaceholder')}
                className={`input-field ${errors.email ? 'input-error' : ''}`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('phone')} <span className="text-gray-400">{t('phoneOptional')}</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder={t('phonePlaceholder')}
                className={`input-field ${errors.phone ? 'input-error' : ''}`}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('message')}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t('messagePlaceholder')}
                rows={3}
                className={`input-field ${errors.message ? 'input-error' : ''}`}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-500">{errors.message}</p>
              )}
            </div>

            {/* Public display */}
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isPublic"
                id="isPublic"
                checked={formData.isPublic}
                onChange={handleChange}
                className="w-4 h-4 text-saffron-500 border-gray-300 rounded focus:ring-saffron-500"
              />
              <label htmlFor="isPublic" className="ml-2 text-sm text-gray-700">
                {t('displayPublic')}
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center space-x-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>{t('processing')}</span>
                </span>
              ) : (
                <span>
                  {t('pay')} {formData.amount ? formatCurrency(parseFloat(formData.amount)) : ''}
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
