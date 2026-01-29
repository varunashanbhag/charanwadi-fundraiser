# Charanvadi Temple Fundraiser - Development Guidelines

## Project Overview
A Next.js-based fundraising website for Charanvadi Temple construction in Wada, Maharashtra.

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL with Prisma ORM
- **Payments:** Razorpay
- **Authentication:** NextAuth.js (admin only)
- **Internationalization:** next-intl (EN, HI, MR)
- **Deployment:** Vercel

## Development Philosophy

### 1. Spec-First Development
- Always read specifications before coding
- Reference FR-xxx and TC-xxx in commits
- Validate against acceptance criteria

### 2. Test-First Approach
- Write tests before implementation when possible
- Each feature must have corresponding test cases
- Maintain >80% code coverage

### 3. Security-First
- Never expose API keys in client code
- Validate all user inputs server-side
- Use Razorpay webhook signature verification
- Sanitize all database inputs

### 4. Performance Budget
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Time to Interactive: <3s
- Bundle size: <200KB (initial)

## Directory Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── [locale]/           # i18n routes
│   ├── api/                # API routes
│   └── admin/              # Admin dashboard
├── components/             # React components
│   ├── ui/                 # Base UI components
│   ├── donation/           # Donation-related
│   ├── gallery/            # Gallery components
│   └── admin/              # Admin components
├── lib/                    # Utilities and helpers
│   ├── razorpay/           # Payment integration
│   ├── db/                 # Database utilities
│   └── i18n/               # Internationalization
├── hooks/                  # Custom React hooks
├── types/                  # TypeScript types
└── styles/                 # Global styles
```

## Coding Standards

### TypeScript
- Use strict mode
- Define interfaces for all data structures
- Avoid `any` type
- Use proper error handling with Result types

### React/Next.js
- Use Server Components by default
- Client Components only when needed (interactivity)
- Implement proper loading and error states
- Use React Suspense for async operations

### Styling
- Use Tailwind CSS utility classes
- Follow mobile-first approach
- Maintain consistent spacing (4px base)
- Use CSS variables for theme colors

### Git Commits
- Format: `<type>(scope): description [FR-xxx]`
- Types: feat, fix, docs, style, refactor, test, chore
- Reference specification IDs in commits

## Quality Checklist
Before committing:
- [ ] Code follows TypeScript strict mode
- [ ] All tests pass
- [ ] No console errors/warnings
- [ ] Accessibility checked (WCAG 2.1 AA)
- [ ] Mobile responsive verified
- [ ] i18n strings added for all languages

## Commands
```bash
npm run dev          # Start development server
npm run build        # Production build
npm run test         # Run tests
npm run lint         # Lint code
npm run type-check   # TypeScript check
npm run db:push      # Push Prisma schema
npm run db:studio    # Open Prisma Studio
```

## Environment Variables
Required in `.env.local`:
```
DATABASE_URL=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
```

## Contact
For questions about this project, refer to the specifications in `/specs` directory.
