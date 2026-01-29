'use client'

import { useTranslations } from 'next-intl'
import { useSearchParams, useParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import ShareButtons from '@/components/share/share-buttons'
import { formatCurrency } from '@/lib/utils/format'

export default function SuccessContent() {
  const t = useTranslations('success')
  const searchParams = useSearchParams()
  const params = useParams()
  const locale = params.locale as string

  const paymentId = searchParams.get('payment_id') || ''
  const amount = parseFloat(searchParams.get('amount') || '0')
  const email = searchParams.get('email') || ''

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center py-16 bg-gradient-to-br from-green-50 to-gold-50">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Success icon */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {t('title')}
            </h1>

            {/* Message */}
            <p className="text-lg text-gray-600 mb-6">
              {t('message', { amount: formatCurrency(amount) })}
            </p>

            {/* Receipt ID */}
            {paymentId && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-500">{t('receiptId')}</p>
                <p className="font-mono text-gray-900">{paymentId}</p>
              </div>
            )}

            {/* Share section */}
            <div className="border-t pt-6 mt-6">
              <p className="text-gray-600 mb-4">{t('shareContribution')}</p>
              <ShareButtons />
            </div>

            {/* Back button */}
            <Link
              href={`/${locale}`}
              className="btn-secondary inline-block mt-6"
            >
              {t('backToCampaign')}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
