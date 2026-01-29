# Charanvadi Temple Fundraiser

A Next.js-based fundraising website for the Charanvadi Temple construction project in Wada, Maharashtra.

## Features

- **Donation System** - Custom amount donations via Razorpay (UPI, Cards, Netbanking)
- **Progress Tracking** - Real-time progress bar with donation statistics
- **Donor Wall** - Public display of donors with privacy options
- **Multi-language** - English, Hindi, and Marathi support
- **Social Sharing** - WhatsApp, Facebook, Twitter with pre-filled messages
- **Admin Dashboard** - Donation management, gallery, updates (coming soon)

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL with Prisma ORM
- **Payments:** Razorpay
- **Internationalization:** next-intl
- **Deployment:** Vercel

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Razorpay account (test mode for development)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd charanvadi-temple-fundraiser
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Edit `.env.local` with your credentials:
   - `DATABASE_URL` - PostgreSQL connection string
   - `RAZORPAY_KEY_ID` - Razorpay key ID
   - `RAZORPAY_KEY_SECRET` - Razorpay key secret
   - `RAZORPAY_WEBHOOK_SECRET` - For webhook verification

5. Set up the database:
   ```bash
   npx prisma db push
   npm run db:seed
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `RAZORPAY_KEY_ID` | Razorpay API key ID | Yes |
| `RAZORPAY_KEY_SECRET` | Razorpay API key secret | Yes |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay webhook secret | Yes |
| `NEXTAUTH_SECRET` | NextAuth session secret | Yes |
| `NEXTAUTH_URL` | App URL for NextAuth | Yes |
| `RESEND_API_KEY` | Resend email API key | Optional |

## Development

```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Type check
npm run type-check

# Run tests
npm run test

# Open Prisma Studio
npm run db:studio
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Manual

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/           # Internationalized pages
│   └── api/                # API routes
├── components/             # React components
├── lib/                    # Utilities and services
├── types/                  # TypeScript types
└── styles/                 # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is for the Charanvadi community. Contact for licensing details.

---

Made with 🙏 for Charanvadi
