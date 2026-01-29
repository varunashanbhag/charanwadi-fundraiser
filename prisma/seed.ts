import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create default campaign
  const campaign = await prisma.campaign.upsert({
    where: { id: 'default-campaign' },
    update: {},
    create: {
      id: 'default-campaign',
      title: 'Charanvadi Temple Construction',
      description: 'Help us build a sacred space for our community in Charanvadi Village, Wada, Maharashtra.',
      goalAmount: 5000000, // ₹50,000 in paise
      isActive: true,
      startDate: new Date(),
    },
  })

  console.log('Created campaign:', campaign.title)

  // Create default admin user
  const passwordHash = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@charanvadi.org' },
    update: {},
    create: {
      email: 'admin@charanvadi.org',
      passwordHash,
      name: 'Temple Admin',
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  })

  console.log('Created admin user:', admin.email)

  // Create some sample updates
  const updates = [
    {
      title: 'Campaign Launched',
      content: 'We are excited to announce the launch of our fundraising campaign for the Charanvadi Temple construction.',
    },
    {
      title: 'Bhoomi Puja Ceremony',
      content: 'The foundation stone laying ceremony (Bhoomi Puja) was performed with great devotion and blessings.',
    },
  ]

  for (const update of updates) {
    await prisma.update.create({
      data: update,
    })
  }

  console.log('Created sample updates')

  // Create default settings
  const settings = [
    { key: 'site.title', value: JSON.stringify('Charanvadi Temple Fundraiser') },
    { key: 'site.description', value: JSON.stringify('Help us build a sacred space for our community') },
    { key: 'contact.email', value: JSON.stringify('temple@charanvadi.org') },
  ]

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    })
  }

  console.log('Created default settings')

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
