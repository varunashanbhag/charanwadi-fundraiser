# Data Model Specification
## Charanvadi Temple Fundraiser

**Version:** 1.0.0
**Created:** 2026-01-29

---

## Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ═══════════════════════════════════════════════════════════════════
// DONOR MODEL
// ═══════════════════════════════════════════════════════════════════

model Donor {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String?
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  // Relations
  donations Donation[]

  @@map("donors")
}

// ═══════════════════════════════════════════════════════════════════
// DONATION MODEL
// ═══════════════════════════════════════════════════════════════════

model Donation {
  id              String         @id @default(cuid())
  amount          Int            // Amount in smallest currency unit (paise)
  currency        String         @default("INR")
  status          DonationStatus @default(PENDING)

  // Razorpay fields
  razorpayOrderId   String?      @unique @map("razorpay_order_id")
  razorpayPaymentId String?      @unique @map("razorpay_payment_id")
  razorpaySignature String?      @map("razorpay_signature")

  // Donor info
  donorId         String         @map("donor_id")
  donor           Donor          @relation(fields: [donorId], references: [id])

  // Display options
  message         String?
  isPublic        Boolean        @default(true) @map("is_public")
  displayName     String?        @map("display_name") // Custom display name

  // Timestamps
  createdAt       DateTime       @default(now()) @map("created_at")
  updatedAt       DateTime       @updatedAt @map("updated_at")
  completedAt     DateTime?      @map("completed_at")

  @@index([donorId])
  @@index([status])
  @@index([createdAt])
  @@map("donations")
}

enum DonationStatus {
  PENDING
  PROCESSING
  COMPLETED
  FAILED
  REFUNDED
}

// ═══════════════════════════════════════════════════════════════════
// CAMPAIGN MODEL
// ═══════════════════════════════════════════════════════════════════

model Campaign {
  id          String    @id @default(cuid())
  title       String
  description String?   @db.Text
  goalAmount  Int       @map("goal_amount") // In paise
  isActive    Boolean   @default(true) @map("is_active")
  startDate   DateTime  @default(now()) @map("start_date")
  endDate     DateTime? @map("end_date")
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")

  @@map("campaigns")
}

// ═══════════════════════════════════════════════════════════════════
// GALLERY IMAGE MODEL
// ═══════════════════════════════════════════════════════════════════

model GalleryImage {
  id        String   @id @default(cuid())
  url       String
  caption   String?
  altText   String?  @map("alt_text")
  order     Int      @default(0)
  isActive  Boolean  @default(true) @map("is_active")
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  @@index([order])
  @@map("gallery_images")
}

// ═══════════════════════════════════════════════════════════════════
// UPDATE/PROGRESS MODEL
// ═══════════════════════════════════════════════════════════════════

model Update {
  id        String   @id @default(cuid())
  title     String
  content   String   @db.Text
  imageUrl  String?  @map("image_url")
  isActive  Boolean  @default(true) @map("is_active")
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  @@index([createdAt])
  @@map("updates")
}

// ═══════════════════════════════════════════════════════════════════
// ADMIN USER MODEL
// ═══════════════════════════════════════════════════════════════════

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String    @map("password_hash")
  name          String?
  role          UserRole  @default(ADMIN)
  isActive      Boolean   @default(true) @map("is_active")
  lastLoginAt   DateTime? @map("last_login_at")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")

  @@map("users")
}

enum UserRole {
  ADMIN
  SUPER_ADMIN
}

// ═══════════════════════════════════════════════════════════════════
// SETTINGS MODEL (Key-Value Store)
// ═══════════════════════════════════════════════════════════════════

model Setting {
  key       String   @id
  value     String   @db.Text
  updatedAt DateTime @updatedAt @map("updated_at")

  @@map("settings")
}
```

---

## Entity Descriptions

### Donor

Stores donor information for all donations.

| Field | Type | Description |
|-------|------|-------------|
| id | cuid | Unique identifier |
| name | String | Donor's full name |
| email | String | Email for receipts |
| phone | String? | Optional phone number |
| createdAt | DateTime | When donor first donated |
| donations | Donation[] | All donations by this donor |

**Business Rules:**
- Same email = same donor (for tracking repeat donors)
- Name may vary across donations
- Phone optional for flexibility

---

### Donation

Core transaction record for each donation.

| Field | Type | Description |
|-------|------|-------------|
| id | cuid | Unique identifier |
| amount | Int | Amount in paise (e.g., 50100 = ₹501) |
| currency | String | Always "INR" for now |
| status | Enum | PENDING → COMPLETED/FAILED |
| razorpayOrderId | String? | Razorpay order reference |
| razorpayPaymentId | String? | Razorpay payment reference |
| razorpaySignature | String? | For verification |
| donorId | String | FK to Donor |
| message | String? | Optional donor message |
| isPublic | Boolean | Show on donor wall? |
| displayName | String? | Custom name for display |
| completedAt | DateTime? | When payment confirmed |

**Business Rules:**
- Amount stored in paise (integer) to avoid floating point issues
- Status flow: PENDING → PROCESSING → COMPLETED/FAILED
- REFUNDED only via admin action
- isPublic defaults to true (opt-out)

**Indexes:**
- donorId - For donor history queries
- status - For filtering by status
- createdAt - For chronological listing

---

### Campaign

Stores campaign/goal information.

| Field | Type | Description |
|-------|------|-------------|
| id | cuid | Unique identifier |
| title | String | Campaign title |
| description | String? | Campaign description |
| goalAmount | Int | Target amount in paise |
| isActive | Boolean | Currently active? |
| startDate | DateTime | Campaign start |
| endDate | DateTime? | Campaign end (null = ongoing) |

**Business Rules:**
- Only one active campaign at a time for v1
- goalAmount in paise (5000000 = ₹50,000)
- Progress calculated by summing COMPLETED donations

---

### GalleryImage

Stores gallery/construction photos.

| Field | Type | Description |
|-------|------|-------------|
| id | cuid | Unique identifier |
| url | String | Image URL (Vercel Blob or CDN) |
| caption | String? | Image caption |
| altText | String? | Accessibility alt text |
| order | Int | Display order (lower = first) |
| isActive | Boolean | Show in gallery? |

**Business Rules:**
- Images stored in external storage (Vercel Blob)
- Order used for manual sorting
- Soft delete via isActive flag

---

### Update

Stores construction progress updates.

| Field | Type | Description |
|-------|------|-------------|
| id | cuid | Unique identifier |
| title | String | Update title |
| content | String | Rich text content |
| imageUrl | String? | Optional image |
| isActive | Boolean | Show in timeline? |

**Business Rules:**
- Displayed in reverse chronological order
- Supports basic HTML/markdown in content
- imageUrl optional for text-only updates

---

### User (Admin)

Admin user accounts.

| Field | Type | Description |
|-------|------|-------------|
| id | cuid | Unique identifier |
| email | String | Login email (unique) |
| passwordHash | String | Hashed password (bcrypt) |
| name | String? | Display name |
| role | Enum | ADMIN or SUPER_ADMIN |
| isActive | Boolean | Can login? |
| lastLoginAt | DateTime? | Last successful login |

**Business Rules:**
- Password hashed with bcrypt (12 rounds)
- SUPER_ADMIN can manage other admins
- isActive = false blocks login

---

### Setting

Key-value store for site settings.

| Field | Type | Description |
|-------|------|-------------|
| key | String | Setting key (PK) |
| value | String | JSON-encoded value |

**Common Settings:**
- `site.title` - Site title
- `site.description` - Meta description
- `contact.email` - Contact email
- `contact.phone` - Contact phone
- `social.whatsapp` - WhatsApp message template

---

## Computed Values

### Campaign Progress

```typescript
// Computed, not stored
interface CampaignProgress {
  totalRaised: number;      // Sum of COMPLETED donations
  donorCount: number;       // Count of unique donors
  percentComplete: number;  // (totalRaised / goalAmount) * 100
  remainingAmount: number;  // goalAmount - totalRaised
}
```

### Donor Statistics

```typescript
// Computed, not stored
interface DonorStats {
  totalDonated: number;     // Sum of donor's COMPLETED donations
  donationCount: number;    // Number of donations
  firstDonation: Date;      // Earliest donation date
  lastDonation: Date;       // Latest donation date
}
```

---

## Seed Data

```typescript
// prisma/seed.ts

// Default campaign
{
  id: 'clxxxxxxxxxxxxxx',
  title: 'Charanvadi Temple Construction',
  description: 'Help us build a temple for our community...',
  goalAmount: 5000000, // ₹50,000 in paise
  isActive: true,
  startDate: new Date('2026-01-01')
}

// Default admin user
{
  email: 'admin@example.com',
  passwordHash: await bcrypt.hash('changeme123', 12),
  name: 'Temple Admin',
  role: 'SUPER_ADMIN',
  isActive: true
}

// Default settings
{
  key: 'site.title',
  value: JSON.stringify('Charanvadi Temple Fundraiser')
}
```

---

## Migrations Strategy

### Initial Migration

1. Create all tables with schema above
2. Seed default campaign
3. Seed admin user
4. Seed default settings

### Future Migrations

| Version | Changes |
|---------|---------|
| 1.1 | Add `recurring` field to Donation |
| 1.2 | Add `category` to GalleryImage |
| 2.0 | Add multi-campaign support |

---

*Data model specification completed: 2026-01-29*
