'use client'

import { useTranslations } from 'next-intl'
import { formatCurrency } from '@/lib/utils/format'
import { useEffect, useState } from 'react'

interface ProgressBarProps {
  current: number
  goal: number
  donorCount: number
}

export default function ProgressBar({ current, goal, donorCount }: ProgressBarProps) {
  const t = useTranslations('progress')
  const [animated, setAnimated] = useState(false)

  const percentage = Math.min((current / goal) * 100, 100)
  const formattedCurrent = formatCurrency(current)
  const formattedGoal = formatCurrency(goal)

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setAnimated(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 bg-gradient-to-r from-gold-400 to-gold-500 rounded-full transition-all duration-1000 ease-out ${
            animated ? '' : 'w-0'
          }`}
          style={{ width: animated ? `${percentage}%` : '0%' }}
        />
      </div>

      {/* Stats */}
      <div className="flex justify-between items-center text-sm md:text-base">
        <div>
          <span className="font-bold text-xl md:text-2xl text-gray-900">
            {formattedCurrent}
          </span>
          <span className="text-gray-500 ml-1">
            {t('raised')}
          </span>
        </div>
        <div className="text-right">
          <span className="font-bold text-xl md:text-2xl text-saffron-500">
            {Math.round(percentage)}%
          </span>
          <span className="text-gray-500 ml-1">
            {t('funded')}
          </span>
        </div>
      </div>

      {/* Goal and donors */}
      <div className="flex justify-between text-sm text-gray-500">
        <span>
          {t('of')} {formattedGoal} {t('goal')}
        </span>
        <span>
          {donorCount} {t('donors')}
        </span>
      </div>
    </div>
  )
}
