'use client'

import { useTranslations } from 'next-intl'
import { PublicDonation } from '@/types/donation'
import { formatCurrency, formatRelativeTime } from '@/lib/utils/format'
import { useParams } from 'next/navigation'

interface DonorWallProps {
  donations: PublicDonation[]
  totalCount: number
}

export default function DonorWall({ donations, totalCount }: DonorWallProps) {
  const t = useTranslations('donorWall')
  const params = useParams()
  const locale = params.locale as string

  if (donations.length === 0) {
    return null
  }

  return (
    <section className="py-16 bg-saffron-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-center">{t('title')}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {donations.map((donation) => (
            <div
              key={donation.id}
              className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">🙏</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {donation.displayName || t('anonymous')}
                  </p>
                  <p className="text-saffron-600 font-bold">
                    {formatCurrency(donation.amount)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formatRelativeTime(new Date(donation.createdAt), locale)}
                  </p>
                  {donation.message && (
                    <p className="text-sm text-gray-600 mt-2 italic">
                      "{donation.message}"
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {totalCount > donations.length && (
          <div className="text-center mt-8">
            <button className="btn-secondary">
              {t('viewAll')} ({totalCount})
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
