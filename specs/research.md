# Research Document
## Charanvadi Temple Fundraiser - External Dependencies

**Created:** 2026-01-29
**Status:** Complete

---

## 1. Payment Gateway: Razorpay

### Overview
Razorpay is India's leading payment gateway with extensive support for UPI, cards, netbanking, and wallets.

### Integration Approach
- **SDK:** `razorpay` npm package for backend
- **Checkout:** Razorpay Checkout.js for frontend
- **Webhooks:** For payment confirmation

### Key Features Needed
| Feature | Razorpay Support | Implementation |
|---------|------------------|----------------|
| UPI | Yes | Default payment method |
| Credit/Debit Cards | Yes | Standard checkout |
| Netbanking | Yes | Standard checkout |
| Wallet | Yes | Paytm, PhonePe, etc. |
| Recurring | Yes (but not needed) | Skip for v1 |
| Refunds | Yes | Admin dashboard |

### API Endpoints Required
```
POST /orders - Create order
POST /payments/verify - Verify payment
GET /payments/:id - Get payment details
POST /refunds - Process refund (future)
```

### Webhook Events
- `payment.captured` - Payment successful
- `payment.failed` - Payment failed
- `refund.processed` - Refund completed

### Security Considerations
1. Never expose key_secret to frontend
2. Verify webhook signatures
3. Use HTTPS only
4. Validate order amount server-side

### Documentation
- [Razorpay Docs](https://razorpay.com/docs/)
- [Node.js SDK](https://github.com/razorpay/razorpay-node)
- [Webhooks](https://razorpay.com/docs/webhooks/)

### Pricing
- 2% per transaction (no setup fee)
- GST additional
- Suitable for small campaigns

---

## 2. Framework: Next.js 14+

### Why Next.js
- Server-side rendering for SEO
- App Router for modern patterns
- API routes for backend
- Built-in optimization
- Easy Vercel deployment

### Key Features Used
| Feature | Purpose |
|---------|---------|
| App Router | Page routing with layouts |
| Server Components | Reduced client JS |
| Server Actions | Form handling |
| API Routes | Payment webhooks |
| next/image | Image optimization |
| Metadata API | SEO optimization |

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)

---

## 3. Database: PostgreSQL with Prisma

### Why PostgreSQL
- Reliable ACID transactions (critical for payments)
- Rich query capabilities
- Excellent Prisma support
- Free tier on Vercel Postgres

### Why Prisma
- Type-safe database client
- Schema migrations
- Prisma Studio for admin
- Excellent DX

### Hosting Options
| Provider | Free Tier | Recommendation |
|----------|-----------|----------------|
| Vercel Postgres | 256MB | Best for Vercel deploy |
| Supabase | 500MB | Alternative |
| Neon | 0.5GB | Alternative |
| Railway | $5 credit | Good for testing |

### Documentation
- [Prisma Docs](https://www.prisma.io/docs)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)

---

## 4. Internationalization: next-intl

### Why next-intl
- Native Next.js App Router support
- Type-safe messages
- Easy pluralization
- Good DX

### Languages
| Code | Language | Direction |
|------|----------|-----------|
| en | English | LTR |
| hi | Hindi | LTR |
| mr | Marathi | LTR |

### Implementation
- Message files in `messages/{locale}.json`
- Locale detection via URL segment
- Middleware for locale routing

### Documentation
- [next-intl Docs](https://next-intl-docs.vercel.app/)

---

## 5. Authentication: NextAuth.js

### Why NextAuth.js
- Works with Next.js App Router
- Multiple provider support
- Session management
- Secure by default

### Provider for Admin
- Credentials provider (email/password)
- Simple for single admin user
- No OAuth complexity needed

### Documentation
- [NextAuth.js Docs](https://authjs.dev/)

---

## 6. Styling: Tailwind CSS

### Why Tailwind
- Utility-first approach
- Great for rapid development
- Excellent responsive design
- Small production bundle

### Configuration
- Custom color palette for temple theme
- Typography plugin for content
- Forms plugin for inputs

### Documentation
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## 7. Email: Resend (or alternatives)

### Options Evaluated
| Service | Free Tier | Ease of Use |
|---------|-----------|-------------|
| Resend | 3,000/month | Excellent |
| SendGrid | 100/day | Good |
| Nodemailer + Gmail | 500/day | Medium |

### Recommendation
**Resend** - Modern API, great React email support, generous free tier.

### Use Cases
1. Donation confirmation to donor
2. New donation alert to admin
3. Campaign updates (future)

### Documentation
- [Resend Docs](https://resend.com/docs)

---

## 8. Image Optimization

### Next.js Image
- Built-in optimization
- Lazy loading
- WebP conversion
- Responsive sizes

### Image Storage
| Option | Free Tier | Recommendation |
|--------|-----------|----------------|
| Vercel Blob | 100MB | Simple |
| Cloudinary | 25GB | More features |
| Uploadthing | 2GB | Easy setup |

### Recommendation
Start with Vercel Blob, migrate to Cloudinary if needed.

---

## 9. Analytics (Optional)

### Options
| Service | Privacy | Cost |
|---------|---------|------|
| Vercel Analytics | Good | Free tier |
| Plausible | Excellent | $9/month |
| PostHog | Good | Free tier |

### Recommendation
**Vercel Analytics** - Already integrated, no additional setup.

---

## 10. Deployment: Vercel

### Why Vercel
- Next.js creators, best support
- Free tier sufficient for this project
- Built-in analytics
- Easy custom domain
- Automatic HTTPS

### Free Tier Limits
- 100GB bandwidth
- Unlimited deployments
- Custom domain support
- Edge functions

### Documentation
- [Vercel Docs](https://vercel.com/docs)

---

## Dependency Summary

### npm Dependencies (Production)
```json
{
  "next": "^14.1.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "@prisma/client": "^5.9.0",
  "razorpay": "^2.9.0",
  "next-intl": "^3.4.0",
  "next-auth": "^5.0.0",
  "resend": "^3.0.0",
  "zod": "^3.22.0"
}
```

### npm Dependencies (Development)
```json
{
  "typescript": "^5.3.0",
  "tailwindcss": "^3.4.0",
  "prisma": "^5.9.0",
  "@types/node": "^20.0.0",
  "@types/react": "^18.2.0",
  "eslint": "^8.56.0",
  "eslint-config-next": "^14.1.0",
  "vitest": "^1.2.0",
  "@playwright/test": "^1.41.0"
}
```

---

## External Services Required

| Service | Required For | Account Type |
|---------|--------------|--------------|
| Razorpay | Payments | Business (KYC) |
| Vercel | Hosting | Free |
| Domain Registrar | Custom domain | Paid (~₹500/year) |
| Resend | Emails | Free tier |

---

## Setup Checklist

- [ ] Create Razorpay account, complete KYC
- [ ] Get Razorpay test API keys
- [ ] Create Vercel account
- [ ] Setup Vercel Postgres database
- [ ] Configure Resend account
- [ ] (Optional) Register domain name

---

*Research completed: 2026-01-29*
