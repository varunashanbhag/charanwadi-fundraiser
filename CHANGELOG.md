# Changelog

All notable changes to the Charanvadi Temple Fundraiser will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-01-29

### Added
- Initial release of Charanvadi Temple Fundraiser

#### Public Website
- Homepage with campaign hero section
- Real-time progress bar with animation
- Donation form with custom amount input
- Quick amount selection buttons (₹101, ₹501, ₹1001, ₹5001)
- Donor wall displaying public donations
- Social sharing (WhatsApp, Facebook, Twitter, Copy Link)
- Multi-language support (English, Hindi, Marathi)
- Language switcher in header
- Responsive design for mobile devices
- Success and error pages for payment flow

#### Payment Integration
- Razorpay payment gateway integration
- Support for UPI, cards, netbanking, wallets
- Secure webhook handling for payment confirmation
- Payment verification with signature validation

#### Backend
- PostgreSQL database with Prisma ORM
- RESTful API for donations
- Campaign management model
- Donor and donation tracking
- Gallery image management model
- Progress updates model

#### Developer Experience
- TypeScript strict mode
- Tailwind CSS styling
- ESLint configuration
- Vitest for unit testing
- Playwright for E2E testing
- GitHub Actions CI/CD

### Technical Details
- Next.js 14 with App Router
- Server Components for performance
- next-intl for internationalization
- Zod for validation
- bcrypt for password hashing

---

## Future Releases

### [1.1.0] - Planned
- Admin dashboard UI
- Email notifications with Resend
- Gallery page with lightbox
- Updates/Timeline page
- CSV export for donations

### [1.2.0] - Planned
- 80G tax receipt generation
- Recurring donations support
- Advanced analytics dashboard
- Donor management features

---

*Maintained by the Charanvadi Temple Committee*
