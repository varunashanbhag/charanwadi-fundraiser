# Dependency Manifest
## Charanvadi Temple Fundraiser

**Version:** 1.0.0
**Created:** 2026-01-29

---

## Summary

| Category | Total | Auto-Install | Manual Required |
|----------|-------|--------------|-----------------|
| npm (prod) | 10 | 10 | 0 |
| npm (dev) | 12 | 12 | 0 |
| External Services | 4 | 0 | 4 |

---

## npm Dependencies (Production)

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| next | ^14.1.0 | React framework | Auto-install |
| react | ^18.2.0 | UI library | Auto-install |
| react-dom | ^18.2.0 | React DOM | Auto-install |
| @prisma/client | ^5.9.0 | Database ORM | Auto-install |
| razorpay | ^2.9.0 | Payment SDK | Auto-install |
| next-intl | ^3.4.0 | Internationalization | Auto-install |
| next-auth | ^5.0.0 | Authentication | Auto-install |
| resend | ^3.0.0 | Email sending | Auto-install |
| zod | ^3.22.0 | Schema validation | Auto-install |
| bcryptjs | ^2.4.3 | Password hashing | Auto-install |

---

## npm Dependencies (Development)

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| typescript | ^5.3.0 | Type checking | Auto-install |
| tailwindcss | ^3.4.0 | CSS framework | Auto-install |
| postcss | ^8.4.0 | CSS processing | Auto-install |
| autoprefixer | ^10.4.0 | CSS prefixing | Auto-install |
| prisma | ^5.9.0 | DB migrations | Auto-install |
| @types/node | ^20.0.0 | Node types | Auto-install |
| @types/react | ^18.2.0 | React types | Auto-install |
| @types/bcryptjs | ^2.4.0 | Bcrypt types | Auto-install |
| eslint | ^8.56.0 | Linting | Auto-install |
| eslint-config-next | ^14.1.0 | Next.js ESLint | Auto-install |
| vitest | ^1.2.0 | Unit testing | Auto-install |
| @playwright/test | ^1.41.0 | E2E testing | Auto-install |

---

## External Services

### 1. Razorpay Account

| Field | Details |
|-------|---------|
| **Required For** | Payment processing (FR-003) |
| **Type** | Business account with KYC |
| **Setup Time** | 2-3 days for KYC verification |
| **Credentials Needed** | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` |
| **Cost** | 2% per transaction |
| **Test Mode** | Available immediately |

**Action Required:**
1. Create Razorpay account at https://razorpay.com
2. Complete business KYC
3. Get test API keys for development
4. Configure webhook endpoint

---

### 2. Vercel Account

| Field | Details |
|-------|---------|
| **Required For** | Hosting, deployment (FR all) |
| **Type** | Free tier sufficient |
| **Setup Time** | Immediate |
| **Credentials Needed** | None (uses GitHub auth) |
| **Cost** | Free for this use case |

**Action Required:**
1. Create Vercel account at https://vercel.com
2. Connect GitHub repository
3. Configure environment variables

---

### 3. Vercel Postgres (or alternative)

| Field | Details |
|-------|---------|
| **Required For** | Database storage (all data) |
| **Type** | Managed PostgreSQL |
| **Setup Time** | 5 minutes |
| **Credentials Needed** | `DATABASE_URL` (auto-generated) |
| **Cost** | Free tier: 256MB storage |

**Alternatives:**
- Supabase (500MB free)
- Neon (0.5GB free)
- Railway ($5 credit)

**Action Required:**
1. Create database in Vercel dashboard
2. Copy connection string to `.env.local`
3. Run `npx prisma db push`

---

### 4. Resend Account

| Field | Details |
|-------|---------|
| **Required For** | Email notifications (FR-004) |
| **Type** | Free tier |
| **Setup Time** | 10 minutes |
| **Credentials Needed** | `RESEND_API_KEY` |
| **Cost** | Free: 3,000 emails/month |

**Action Required:**
1. Create Resend account at https://resend.com
2. Add and verify sending domain (or use resend.dev for testing)
3. Generate API key
4. Add to environment variables

---

## Environment Variables

```bash
# .env.local (create this file)

# Database
DATABASE_URL="postgresql://..."

# Razorpay
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="..."
RAZORPAY_WEBHOOK_SECRET="..."

# NextAuth
NEXTAUTH_SECRET="generate-with-openssl-rand"
NEXTAUTH_URL="http://localhost:3000"

# Resend
RESEND_API_KEY="re_..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## Setup Checklist

### Before Development
- [ ] Razorpay test account created
- [ ] Razorpay test API keys obtained
- [ ] Vercel account created
- [ ] Database provisioned
- [ ] Resend account created
- [ ] All environment variables configured

### Before Production
- [ ] Razorpay KYC completed
- [ ] Razorpay live API keys obtained
- [ ] Razorpay webhook configured (production URL)
- [ ] Custom domain configured (optional)
- [ ] Resend domain verified
- [ ] Environment variables in Vercel

---

## No Manual Dependencies Required

This project uses only:
- Public npm packages (auto-installed)
- Standard external services (API-based)

No proprietary plugins or private packages needed.

---

*Dependency manifest completed: 2026-01-29*
