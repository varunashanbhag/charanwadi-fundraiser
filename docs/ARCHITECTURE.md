# Architecture Document
## Charanvadi Temple Fundraiser

**Version:** 1.0.0
**Created:** 2026-01-29

---

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Client Layer                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐     │
│  │   Public Pages  │  │  Admin Dashboard │  │  Razorpay SDK   │     │
│  │   (Next.js RSC) │  │  (Client Comp)   │  │  (Checkout.js)  │     │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘     │
└───────────┼─────────────────────┼─────────────────────┼─────────────┘
            │                     │                     │
┌───────────▼─────────────────────▼─────────────────────▼─────────────┐
│                         API Layer (Next.js)                          │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐     │
│  │  API Routes     │  │  Server Actions │  │  Webhooks       │     │
│  │  /api/...       │  │  (form handling)│  │  /api/webhook   │     │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘     │
└───────────┼─────────────────────┼─────────────────────┼─────────────┘
            │                     │                     │
┌───────────▼─────────────────────▼─────────────────────▼─────────────┐
│                         Service Layer                                │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐     │
│  │  Donation Svc   │  │  Payment Svc    │  │  Email Svc      │     │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘     │
└───────────┼─────────────────────┼─────────────────────┼─────────────┘
            │                     │                     │
┌───────────▼─────────────────────▼───────────┐  ┌──────▼──────┐
│           Data Layer (Prisma + PostgreSQL)   │  │   Resend    │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐        │  │   (Email)   │
│  │Donations│ │ Donors  │ │ Gallery │        │  └─────────────┘
│  └─────────┘ └─────────┘ └─────────┘        │
└─────────────────────────────────────────────┘
                    │
            ┌───────▼───────┐
            │   Razorpay    │
            │   (Payments)  │
            └───────────────┘
```

---

## Directory Structure

```
charanvadi-temple-fundraiser/
├── CLAUDE.md                    # Development guidelines
├── CONSTITUTION.md              # Project governance
├── specs/                       # Specifications
│   ├── ESTIMATION_REPORT.md
│   ├── SPECIFICATION.md
│   ├── research.md
│   └── data-model.md
├── docs/                        # Documentation
│   ├── ARCHITECTURE.md          # This file
│   ├── UI_DESIGN_SPEC.md
│   └── API.md
├── tests/                       # Test files
│   ├── MANUAL_TEST_CASES.md
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── reports/                     # Generated reports
├── src/                         # Source code
│   ├── app/                     # Next.js App Router
│   │   ├── [locale]/            # Internationalized routes
│   │   │   ├── page.tsx         # Homepage
│   │   │   ├── layout.tsx       # Root layout
│   │   │   ├── donate/
│   │   │   │   └── page.tsx     # Donation page
│   │   │   ├── success/
│   │   │   │   └── page.tsx     # Payment success
│   │   │   ├── gallery/
│   │   │   │   └── page.tsx     # Gallery page
│   │   │   └── updates/
│   │   │       └── page.tsx     # Updates page
│   │   ├── admin/               # Admin dashboard (not localized)
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx         # Dashboard home
│   │   │   ├── donations/
│   │   │   ├── gallery/
│   │   │   ├── updates/
│   │   │   └── settings/
│   │   └── api/                 # API routes
│   │       ├── donations/
│   │       │   └── route.ts     # Donation CRUD
│   │       ├── payment/
│   │       │   ├── create/
│   │       │   │   └── route.ts # Create Razorpay order
│   │       │   └── verify/
│   │       │       └── route.ts # Verify payment
│   │       ├── webhook/
│   │       │   └── razorpay/
│   │       │       └── route.ts # Razorpay webhooks
│   │       └── auth/
│   │           └── [...nextauth]/
│   │               └── route.ts # NextAuth routes
│   ├── components/              # React components
│   │   ├── ui/                  # Base UI components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── progress.tsx
│   │   │   └── modal.tsx
│   │   ├── donation/            # Donation-specific
│   │   │   ├── donation-form.tsx
│   │   │   ├── amount-input.tsx
│   │   │   ├── donor-details.tsx
│   │   │   └── payment-button.tsx
│   │   ├── campaign/            # Campaign components
│   │   │   ├── hero.tsx
│   │   │   ├── progress-bar.tsx
│   │   │   ├── donor-wall.tsx
│   │   │   └── stats.tsx
│   │   ├── gallery/             # Gallery components
│   │   │   ├── gallery-grid.tsx
│   │   │   └── lightbox.tsx
│   │   ├── updates/             # Updates components
│   │   │   └── timeline.tsx
│   │   ├── share/               # Social sharing
│   │   │   └── share-buttons.tsx
│   │   ├── layout/              # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   └── language-switcher.tsx
│   │   └── admin/               # Admin components
│   │       ├── sidebar.tsx
│   │       ├── stats-cards.tsx
│   │       ├── donation-table.tsx
│   │       └── image-uploader.tsx
│   ├── lib/                     # Utilities and services
│   │   ├── db/                  # Database utilities
│   │   │   ├── prisma.ts        # Prisma client
│   │   │   └── queries.ts       # Common queries
│   │   ├── razorpay/            # Payment integration
│   │   │   ├── client.ts        # Razorpay SDK setup
│   │   │   ├── orders.ts        # Order creation
│   │   │   └── verify.ts        # Payment verification
│   │   ├── email/               # Email utilities
│   │   │   ├── resend.ts        # Resend client
│   │   │   └── templates/       # Email templates
│   │   │       ├── donation-confirmation.tsx
│   │   │       └── admin-notification.tsx
│   │   ├── i18n/                # Internationalization
│   │   │   ├── config.ts        # i18n configuration
│   │   │   └── get-messages.ts  # Message loading
│   │   ├── utils/               # General utilities
│   │   │   ├── format.ts        # Formatting (currency, date)
│   │   │   └── validation.ts    # Input validation
│   │   └── constants.ts         # App constants
│   ├── hooks/                   # Custom React hooks
│   │   ├── use-donations.ts     # Donation data hook
│   │   └── use-razorpay.ts      # Razorpay integration hook
│   ├── types/                   # TypeScript types
│   │   ├── donation.ts
│   │   ├── donor.ts
│   │   ├── gallery.ts
│   │   └── api.ts
│   ├── styles/                  # Global styles
│   │   └── globals.css          # Tailwind imports
│   └── middleware.ts            # Next.js middleware (i18n)
├── messages/                    # i18n message files
│   ├── en.json
│   ├── hi.json
│   └── mr.json
├── prisma/                      # Prisma schema
│   ├── schema.prisma
│   └── migrations/
├── public/                      # Static assets
│   ├── images/
│   └── fonts/
├── .env.example                 # Environment template
├── .env.local                   # Local environment (git-ignored)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── playwright.config.ts
```

---

## Component Architecture

### Component Hierarchy

```
App (Root Layout)
├── LocaleLayout (messages, direction)
│   ├── Header
│   │   └── LanguageSwitcher
│   ├── HomePage
│   │   ├── Hero
│   │   │   └── ProgressBar
│   │   ├── DonationForm
│   │   │   ├── AmountInput
│   │   │   ├── DonorDetails
│   │   │   └── PaymentButton
│   │   ├── DonorWall
│   │   │   └── DonorCard[]
│   │   ├── GalleryGrid
│   │   │   └── GalleryImage[]
│   │   ├── Timeline
│   │   │   └── UpdateCard[]
│   │   └── ShareButtons
│   └── Footer
│
└── AdminLayout (authenticated)
    ├── Sidebar
    └── AdminPages
        ├── Dashboard
        │   ├── StatsCards
        │   └── DonationChart
        ├── DonationTable
        ├── GalleryManager
        └── UpdatesManager
```

### Component Categories

| Category | Rendering | State |
|----------|-----------|-------|
| `ui/*` | Server or Client | Stateless |
| `campaign/*` | Server (data fetch) | Props |
| `donation/*` | Client (forms) | Local + Server |
| `admin/*` | Client (interactive) | Local + Server |
| `layout/*` | Server | Props |

---

## Data Flow

### Donation Flow

```
User enters amount
       ↓
[DonationForm] validates input (Zod)
       ↓
[PaymentButton] clicked
       ↓
POST /api/payment/create
       ↓
[Razorpay SDK] creates order
       ↓
Razorpay Checkout opens
       ↓
User completes payment
       ↓
Razorpay sends webhook → POST /api/webhook/razorpay
       ↓
[Webhook handler] verifies signature
       ↓
[DonationService] creates donation record
       ↓
[EmailService] sends confirmation
       ↓
Redirect to /success?payment_id=xxx
```

---

## API Design

### RESTful Endpoints

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| GET | `/api/donations` | List donations (public) | No |
| GET | `/api/donations/:id` | Get donation detail | No |
| POST | `/api/payment/create` | Create Razorpay order | No |
| POST | `/api/payment/verify` | Verify payment | No |
| POST | `/api/webhook/razorpay` | Razorpay webhook | Signature |
| GET | `/api/admin/donations` | Admin: list all | Yes |
| PUT | `/api/admin/donations/:id` | Admin: update | Yes |
| DELETE | `/api/admin/donations/:id` | Admin: delete | Yes |
| POST | `/api/admin/gallery` | Admin: upload image | Yes |
| DELETE | `/api/admin/gallery/:id` | Admin: delete image | Yes |
| POST | `/api/admin/updates` | Admin: create update | Yes |

### API Response Format

```typescript
// Success
{
  success: true,
  data: { ... },
  meta?: { page, total, ... }
}

// Error
{
  success: false,
  error: {
    code: "VALIDATION_ERROR",
    message: "Invalid amount",
    details?: { ... }
  }
}
```

---

## Database Design

### Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐
│   Donor     │───────│  Donation   │
├─────────────┤  1:N  ├─────────────┤
│ id          │       │ id          │
│ name        │       │ donor_id    │←──┐
│ email       │       │ amount      │   │
│ phone       │       │ currency    │   │
│ created_at  │       │ status      │   │
└─────────────┘       │ payment_id  │   │
                      │ razorpay_id │   │
                      │ message     │   │
                      │ is_public   │   │
                      │ created_at  │   │
                      └─────────────┘   │
                                        │
┌─────────────┐       ┌─────────────┐   │
│  Campaign   │       │   User      │───┘
├─────────────┤       ├─────────────┤ (admin)
│ id          │       │ id          │
│ title       │       │ email       │
│ goal_amount │       │ password    │
│ current_amt │       │ role        │
│ start_date  │       │ created_at  │
│ end_date    │       └─────────────┘
│ is_active   │
└─────────────┘

┌─────────────┐       ┌─────────────┐
│GalleryImage │       │   Update    │
├─────────────┤       ├─────────────┤
│ id          │       │ id          │
│ url         │       │ title       │
│ caption     │       │ content     │
│ order       │       │ image_url   │
│ created_at  │       │ created_at  │
└─────────────┘       └─────────────┘
```

### Prisma Schema

```prisma
// See specs/data-model.md for full schema
```

---

## Security Architecture

### Authentication

```
Public Routes          Admin Routes
     │                      │
     ↓                      ↓
  No Auth           NextAuth Middleware
     │                      │
     ↓                      ↓
  Access OK          Check Session
                           │
                     ┌─────┴─────┐
                     │           │
                  Valid       Invalid
                     │           │
                     ↓           ↓
                 Access OK   Redirect /login
```

### Payment Security

1. **Order Creation**
   - Validate amount server-side
   - Create order with Razorpay API
   - Return only order_id to client

2. **Payment Verification**
   - Verify Razorpay signature
   - Compare amounts
   - Idempotent processing

3. **Webhook Security**
   - Verify webhook signature
   - Process only `payment.captured`
   - Retry-safe (idempotent)

### Input Validation

All inputs validated with Zod:
```typescript
const DonationSchema = z.object({
  amount: z.number().min(1).max(1000000),
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  message: z.string().max(500).optional(),
  isPublic: z.boolean().default(true)
});
```

---

## Performance Strategy

### Caching

| Data | Strategy | TTL |
|------|----------|-----|
| Campaign stats | ISR | 60s |
| Donor list | ISR | 60s |
| Gallery images | Static | Build |
| Updates | ISR | 300s |

### Image Optimization

- Use `next/image` for all images
- WebP format with fallback
- Responsive srcset
- Lazy loading below fold
- Blur placeholder for gallery

### Bundle Optimization

- Server Components by default
- Dynamic imports for admin
- Tree-shaking enabled
- Minimize client JS

---

## Internationalization Strategy

### URL Structure

```
/en/            # English homepage
/hi/            # Hindi homepage
/mr/            # Marathi homepage
/en/donate      # English donation page
/admin/         # Admin (not localized)
```

### Middleware

```typescript
// middleware.ts
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'hi', 'mr'],
  defaultLocale: 'en',
  localeDetection: true
});
```

### Message Files

```
messages/
├── en.json     # English (source)
├── hi.json     # Hindi
└── mr.json     # Marathi
```

---

## Error Handling

### Error Boundary Structure

```
RootErrorBoundary (app/error.tsx)
├── LocaleErrorBoundary (app/[locale]/error.tsx)
│   └── ComponentErrorBoundary (per feature)
└── APIErrorHandler (lib/utils/errors.ts)
```

### Error Codes

| Code | HTTP | Description |
|------|------|-------------|
| VALIDATION_ERROR | 400 | Invalid input |
| UNAUTHORIZED | 401 | Not authenticated |
| FORBIDDEN | 403 | Not authorized |
| NOT_FOUND | 404 | Resource not found |
| PAYMENT_FAILED | 402 | Payment processing failed |
| SERVER_ERROR | 500 | Internal error |

---

## Monitoring & Logging

### Production Monitoring

- **Vercel Analytics** - Core Web Vitals
- **Vercel Logs** - API route logs
- **Error Tracking** - Consider Sentry for errors

### Logging Strategy

```typescript
// Development: console
// Production: structured JSON logs

logger.info('Donation created', {
  donationId: '123',
  amount: 501,
  donorId: '456'
});
```

---

## Deployment Architecture

### Vercel Deployment

```
GitHub Repository
       │
       ↓ (push to main)
Vercel Build Pipeline
       │
       ├── Build Next.js
       ├── Generate static pages
       ├── Deploy to Edge Network
       │
       ↓
Production (vercel.app or custom domain)
       │
       ├── Edge Functions (middleware)
       ├── Serverless Functions (API routes)
       └── Static Assets (CDN)
```

### Environment Configuration

| Environment | Database | Razorpay |
|-------------|----------|----------|
| Development | Local PG | Test mode |
| Preview | Vercel PG | Test mode |
| Production | Vercel PG | Live mode |

---

## Git Branching Strategy

```
main (production)
  │
  ├── develop (staging)
  │     │
  │     ├── feature/donation-form
  │     ├── feature/admin-dashboard
  │     └── feature/i18n-hindi
  │
  └── hotfix/payment-bug
```

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `hotfix/` - Production fixes
- `docs/` - Documentation only
- `refactor/` - Code refactoring

### Commit Convention

```
feat(donation): add amount validation [FR-001]
fix(payment): handle webhook retry [FR-004]
docs(readme): update setup instructions
```

---

*Architecture document completed: 2026-01-29*
