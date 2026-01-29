export const dynamic = 'force-dynamic'

import { prisma } from '@/lib/db/prisma'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import Hero from '@/components/campaign/hero'
import DonationForm from '@/components/donation/donation-form'
import DonorWall from '@/components/campaign/donor-wall'
import ShareButtons from '@/components/share/share-buttons'
import { CampaignProgress, PublicDonation } from '@/types/donation'

async function getCampaignProgress(): Promise<CampaignProgress> {
  try {
    // Get active campaign
    const campaign = await prisma.campaign.findFirst({
      where: { isActive: true },
    })

    // Get total raised
    const result = await prisma.donation.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { amount: true },
      _count: true,
    })

    const totalRaised = (result._sum.amount || 0) / 100 // Convert from paise
    const goalAmount = campaign ? campaign.goalAmount / 100 : 50000
    const donorCount = result._count || 0
    const percentComplete = goalAmount > 0 ? (totalRaised / goalAmount) * 100 : 0

    return {
      totalRaised,
      goalAmount,
      donorCount,
      percentComplete: Math.min(percentComplete, 100),
    }
  } catch (error) {
    console.error('Failed to get campaign progress:', error)
    // Return defaults if database not available
    return {
      totalRaised: 0,
      goalAmount: 50000,
      donorCount: 0,
      percentComplete: 0,
    }
  }
}

async function getPublicDonations(): Promise<{ donations: PublicDonation[]; totalCount: number }> {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        status: 'COMPLETED',
        isPublic: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 9,
      select: {
        id: true,
        amount: true,
        displayName: true,
        message: true,
        createdAt: true,
      },
    })

    const totalCount = await prisma.donation.count({
      where: {
        status: 'COMPLETED',
        isPublic: true,
      },
    })

    return {
      donations: donations.map((d) => ({
        id: d.id,
        displayName: d.displayName || 'Well-wisher',
        amount: d.amount / 100,
        message: d.message,
        createdAt: d.createdAt,
      })),
      totalCount,
    }
  } catch (error) {
    console.error('Failed to get donations:', error)
    return { donations: [], totalCount: 0 }
  }
}

export default async function HomePage() {
  const [progress, { donations, totalCount }] = await Promise.all([
    getCampaignProgress(),
    getPublicDonations(),
  ])

  const razorpayKeyId = process.env.RAZORPAY_KEY_ID || ''

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <Hero progress={progress} />

        <DonationForm razorpayKeyId={razorpayKeyId} />

        <DonorWall donations={donations} totalCount={totalCount} />

        <ShareButtons />
      </main>

      <Footer />
    </div>
  )
}
