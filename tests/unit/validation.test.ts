import { describe, it, expect } from 'vitest'
import { donationSchema, validateDonation } from '@/lib/utils/validation'

describe('donationSchema', () => {
  describe('amount validation', () => {
    it('accepts valid amounts', () => {
      const result = donationSchema.safeParse({
        amount: 500,
        name: 'Test User',
        email: 'test@example.com',
      })
      expect(result.success).toBe(true)
    })

    it('rejects amount below minimum', () => {
      const result = donationSchema.safeParse({
        amount: 0,
        name: 'Test User',
        email: 'test@example.com',
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('Minimum')
      }
    })

    it('rejects amount above maximum', () => {
      const result = donationSchema.safeParse({
        amount: 2000000,
        name: 'Test User',
        email: 'test@example.com',
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('Maximum')
      }
    })
  })

  describe('name validation', () => {
    it('accepts valid names', () => {
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'Ramesh Kumar',
        email: 'test@example.com',
      })
      expect(result.success).toBe(true)
    })

    it('rejects short names', () => {
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'A',
        email: 'test@example.com',
      })
      expect(result.success).toBe(false)
    })
  })

  describe('email validation', () => {
    it('accepts valid emails', () => {
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'Test User',
        email: 'test@example.com',
      })
      expect(result.success).toBe(true)
    })

    it('rejects invalid emails', () => {
      const invalidEmails = ['invalid', 'test@', '@example.com', 'test@.com']
      for (const email of invalidEmails) {
        const result = donationSchema.safeParse({
          amount: 100,
          name: 'Test User',
          email,
        })
        expect(result.success).toBe(false)
      }
    })
  })

  describe('phone validation', () => {
    it('accepts valid Indian phone numbers', () => {
      const validPhones = ['9876543210', '8765432109', '7654321098', '6543210987']
      for (const phone of validPhones) {
        const result = donationSchema.safeParse({
          amount: 100,
          name: 'Test User',
          email: 'test@example.com',
          phone,
        })
        expect(result.success).toBe(true)
      }
    })

    it('rejects invalid phone numbers', () => {
      const invalidPhones = ['123456789', '5555555555', '12345', 'abcdefghij']
      for (const phone of invalidPhones) {
        const result = donationSchema.safeParse({
          amount: 100,
          name: 'Test User',
          email: 'test@example.com',
          phone,
        })
        expect(result.success).toBe(false)
      }
    })

    it('accepts empty phone (optional field)', () => {
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'Test User',
        email: 'test@example.com',
        phone: '',
      })
      expect(result.success).toBe(true)
    })
  })

  describe('message validation', () => {
    it('accepts valid messages', () => {
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'Test User',
        email: 'test@example.com',
        message: 'Best wishes for the temple construction!',
      })
      expect(result.success).toBe(true)
    })

    it('rejects messages over 500 characters', () => {
      const longMessage = 'a'.repeat(501)
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'Test User',
        email: 'test@example.com',
        message: longMessage,
      })
      expect(result.success).toBe(false)
    })
  })

  describe('isPublic validation', () => {
    it('defaults to true', () => {
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'Test User',
        email: 'test@example.com',
      })
      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.isPublic).toBe(true)
      }
    })

    it('accepts explicit false', () => {
      const result = donationSchema.safeParse({
        amount: 100,
        name: 'Test User',
        email: 'test@example.com',
        isPublic: false,
      })
      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.isPublic).toBe(false)
      }
    })
  })
})

describe('validateDonation', () => {
  it('returns success for valid data', () => {
    const result = validateDonation({
      amount: 500,
      name: 'Test User',
      email: 'test@example.com',
    })
    expect(result.success).toBe(true)
    expect(result.data).toBeDefined()
  })

  it('returns errors for invalid data', () => {
    const result = validateDonation({
      amount: 0,
      name: 'A',
      email: 'invalid',
    })
    expect(result.success).toBe(false)
    expect(result.errors).toBeDefined()
    expect(result.errors?.amount).toBeDefined()
    expect(result.errors?.name).toBeDefined()
    expect(result.errors?.email).toBeDefined()
  })
})
