'use client'

import { useTranslations } from 'next-intl'
import ProgressBar from './progress-bar'
import { CampaignProgress } from '@/types/donation'
import { formatCurrency } from '@/lib/utils/format'

interface HeroProps {
  progress: CampaignProgress
}

export default function Hero({ progress }: HeroProps) {
  const t = useTranslations()

  return (
    <section className="relative bg-gradient-to-br from-saffron-50 to-gold-50 py-16 md:py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF6B00' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Temple icon */}
          <div className="text-6xl mb-6">🛕</div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </p>

          {/* Progress Section */}
          <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <ProgressBar
              current={progress.totalRaised}
              goal={progress.goalAmount}
              donorCount={progress.donorCount}
            />

            {/* CTA Button */}
            <a
              href="#donate"
              className="btn-primary w-full mt-6 text-lg py-4 flex items-center justify-center space-x-2"
            >
              <span>🙏</span>
              <span>{t('hero.donateNow')}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
