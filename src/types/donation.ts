export interface Donation {
  id: string
  amount: number // in paise
  currency: string
  status: DonationStatus
  razorpayOrderId: string | null
  razorpayPaymentId: string | null
  donorId: string
  donor: Donor
  message: string | null
  isPublic: boolean
  displayName: string | null
  createdAt: Date
  completedAt: Date | null
}

export interface Donor {
  id: string
  name: string
  email: string
  phone: string | null
  createdAt: Date
}

export type DonationStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'

export interface PublicDonation {
  id: string
  displayName: string
  amount: number // in rupees
  createdAt: Date
  message: string | null
}

export interface CampaignProgress {
  totalRaised: number // in rupees
  goalAmount: number // in rupees
  donorCount: number
  percentComplete: number
}
