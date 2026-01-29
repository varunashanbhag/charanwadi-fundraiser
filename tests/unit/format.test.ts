import { describe, it, expect } from 'vitest'
import {
  formatCurrency,
  paiseToRupees,
  rupeesToPaise,
  formatRelativeTime,
  formatDate,
} from '@/lib/utils/format'

describe('formatCurrency', () => {
  it('formats currency in Indian Rupees', () => {
    expect(formatCurrency(1000)).toBe('₹1,000')
    expect(formatCurrency(50000)).toBe('₹50,000')
    expect(formatCurrency(100)).toBe('₹100')
  })

  it('handles zero', () => {
    expect(formatCurrency(0)).toBe('₹0')
  })

  it('handles large numbers', () => {
    expect(formatCurrency(1000000)).toBe('₹10,00,000')
  })
})

describe('paiseToRupees', () => {
  it('converts paise to rupees', () => {
    expect(paiseToRupees(10000)).toBe(100)
    expect(paiseToRupees(50100)).toBe(501)
    expect(paiseToRupees(100)).toBe(1)
  })

  it('handles zero', () => {
    expect(paiseToRupees(0)).toBe(0)
  })
})

describe('rupeesToPaise', () => {
  it('converts rupees to paise', () => {
    expect(rupeesToPaise(100)).toBe(10000)
    expect(rupeesToPaise(501)).toBe(50100)
    expect(rupeesToPaise(1)).toBe(100)
  })

  it('handles decimals by rounding', () => {
    expect(rupeesToPaise(100.5)).toBe(10050)
    expect(rupeesToPaise(100.555)).toBe(10056)
  })
})

describe('formatRelativeTime', () => {
  it('formats recent times as "just now" or seconds ago', () => {
    const now = new Date()
    const result = formatRelativeTime(now, 'en')
    expect(result).toMatch(/now|second/)
  })

  it('formats hours ago', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000)
    const result = formatRelativeTime(twoHoursAgo, 'en')
    expect(result).toMatch(/2 hours ago/)
  })

  it('formats days ago', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    const result = formatRelativeTime(twoDaysAgo, 'en')
    expect(result).toMatch(/2 days ago/)
  })
})

describe('formatDate', () => {
  it('formats date in Indian format', () => {
    const date = new Date('2026-01-15')
    const result = formatDate(date, 'en-IN')
    expect(result).toMatch(/15/)
    expect(result).toMatch(/January|Jan/)
    expect(result).toMatch(/2026/)
  })
})
