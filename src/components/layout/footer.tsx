'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function Footer() {
  const t = useTranslations('footer')
  const params = useParams()
  const locale = params.locale as string

  return (
    <footer className="bg-maroon-500 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">{t('project')}</h3>
          <p className="text-maroon-100 mb-4">{t('location')}</p>

          <div className="flex justify-center space-x-6 mb-6">
            <Link
              href={`/${locale}/privacy`}
              className="text-maroon-100 hover:text-white transition-colors"
            >
              {t('privacy')}
            </Link>
            <Link
              href={`/${locale}/terms`}
              className="text-maroon-100 hover:text-white transition-colors"
            >
              {t('terms')}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="text-maroon-100 hover:text-white transition-colors"
            >
              {t('contact')}
            </Link>
          </div>

          <p className="text-maroon-100 text-sm">
            {t('madeWith')} 🙏 {t('for')}
          </p>
        </div>
      </div>
    </footer>
  )
}
