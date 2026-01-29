/**
 * Format currency in Indian Rupees
 */
export function formatCurrency(amount: number, locale: string = 'en-IN'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Format amount from paise to rupees
 */
export function paiseToRupees(paise: number): number {
  return paise / 100
}

/**
 * Format amount from rupees to paise
 */
export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100)
}

/**
 * Format relative time (e.g., "2 days ago")
 */
export function formatRelativeTime(date: Date, locale: string = 'en'): string {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })

  if (diffDays > 0) {
    return rtf.format(-diffDays, 'day')
  } else if (diffHours > 0) {
    return rtf.format(-diffHours, 'hour')
  } else if (diffMinutes > 0) {
    return rtf.format(-diffMinutes, 'minute')
  } else {
    return rtf.format(-diffSeconds, 'second')
  }
}

/**
 * Format date
 */
export function formatDate(date: Date, locale: string = 'en-IN'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}
