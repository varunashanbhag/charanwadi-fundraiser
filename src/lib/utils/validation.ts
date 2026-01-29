import { z } from 'zod'

/**
 * Donation form validation schema
 */
export const donationSchema = z.object({
  amount: z
    .number()
    .min(1, 'Minimum donation is ₹1')
    .max(1000000, 'Maximum donation is ₹10,00,000'),
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit phone number')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .max(500, 'Message must be less than 500 characters')
    .optional(),
  isPublic: z
    .boolean()
    .default(true),
})

export type DonationFormData = z.infer<typeof donationSchema>

/**
 * Validate donation form data
 */
export function validateDonation(data: unknown): {
  success: boolean
  data?: DonationFormData
  errors?: Record<string, string>
} {
  const result = donationSchema.safeParse(data)

  if (result.success) {
    return { success: true, data: result.data }
  }

  const errors: Record<string, string> = {}
  for (const issue of result.error.issues) {
    const path = issue.path[0] as string
    errors[path] = issue.message
  }

  return { success: false, errors }
}

/**
 * Admin login validation schema
 */
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export type LoginFormData = z.infer<typeof loginSchema>
