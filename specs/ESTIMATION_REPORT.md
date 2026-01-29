# Estimation Report
## Charanvadi Temple Fundraiser

**Project Type:** Next.js Fundraising Application
**Estimated Total:** 40-50 hours
**Timeline:** 1-2 weeks (ASAP)
**Confidence:** High (80%)

---

## Executive Summary

| Metric | Value |
|--------|-------|
| Total Features | 12 major, 8 minor |
| Estimated Effort | 40-50 hours |
| Risk Level | Medium |
| Parallelization | 40% of tasks |

---

## Work Breakdown Structure (WBS)

### 1. Project Setup & Infrastructure [S] - 4 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 1.1 Initialize Next.js project | 0.5h | [S] | None |
| 1.2 Configure TypeScript strict mode | 0.5h | [S] | 1.1 |
| 1.3 Setup Tailwind CSS | 0.5h | [P] | 1.1 |
| 1.4 Configure Prisma + PostgreSQL | 1h | [P] | 1.1 |
| 1.5 Setup next-intl (i18n) | 1h | [P] | 1.1 |
| 1.6 Configure ESLint + Prettier | 0.5h | [P] | 1.1 |

**Parallelization:** Tasks 1.3, 1.4, 1.5, 1.6 can run in parallel after 1.1

---

### 2. Database Schema Design [S] - 3 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 2.1 Design Donation model | 0.5h | [S] | 1.4 |
| 2.2 Design Donor model | 0.5h | [S] | 2.1 |
| 2.3 Design Campaign/Goal model | 0.5h | [S] | 2.1 |
| 2.4 Design GalleryImage model | 0.5h | [P] | 1.4 |
| 2.5 Design ProgressUpdate model | 0.5h | [P] | 1.4 |
| 2.6 Design Admin/User model | 0.5h | [P] | 1.4 |

---

### 3. Public Pages [P] - 8 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 3.1 Homepage layout | 2h | [S] | 1.3, 1.5 |
| 3.2 Hero section with campaign info | 1h | [S] | 3.1 |
| 3.3 Progress bar component | 1h | [P] | 2.3 |
| 3.4 Donor wall component | 2h | [P] | 2.1, 2.2 |
| 3.5 Gallery component | 1h | [P] | 2.4 |
| 3.6 Updates/timeline component | 1h | [P] | 2.5 |

**Parallelization:** Tasks 3.3, 3.4, 3.5, 3.6 can run in parallel

---

### 4. Donation Flow [S] - 10 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 4.1 Donation form component | 2h | [S] | 3.1 |
| 4.2 Amount input with validation | 1h | [S] | 4.1 |
| 4.3 Donor details form | 1.5h | [S] | 4.1 |
| 4.4 Razorpay integration (frontend) | 2h | [S] | 4.3 |
| 4.5 Payment API route | 1.5h | [S] | 4.4, 2.1 |
| 4.6 Webhook handler | 1h | [S] | 4.5 |
| 4.7 Success/failure pages | 1h | [S] | 4.5 |

---

### 5. Internationalization [P] - 4 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 5.1 English translations | 1h | [S] | 3.1, 4.1 |
| 5.2 Hindi translations | 1.5h | [P] | 5.1 |
| 5.3 Marathi translations | 1.5h | [P] | 5.1 |

**Parallelization:** Hindi and Marathi can be done in parallel

---

### 6. Social Sharing [P] - 2 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 6.1 Share buttons component | 0.5h | [S] | 3.1 |
| 6.2 WhatsApp share with message | 0.5h | [P] | 6.1 |
| 6.3 Facebook share | 0.5h | [P] | 6.1 |
| 6.4 Twitter/X share | 0.5h | [P] | 6.1 |

---

### 7. Admin Dashboard [S] - 8 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 7.1 Admin authentication (NextAuth) | 1.5h | [S] | 2.6 |
| 7.2 Dashboard layout | 1h | [S] | 7.1 |
| 7.3 Donation list with filters | 2h | [S] | 7.2, 2.1 |
| 7.4 Analytics overview | 1.5h | [S] | 7.3 |
| 7.5 Gallery management | 1h | [P] | 7.2 |
| 7.6 Progress updates CRUD | 1h | [P] | 7.2 |

---

### 8. Email Notifications [P] - 2 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 8.1 Donation confirmation email | 1h | [S] | 4.6 |
| 8.2 Admin notification email | 1h | [P] | 4.6 |

---

### 9. Testing [S] - 6 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 9.1 Unit tests for utilities | 1.5h | [P] | All lib/ |
| 9.2 Component tests | 2h | [P] | All components |
| 9.3 API route tests | 1.5h | [P] | All API routes |
| 9.4 E2E donation flow test | 1h | [S] | 4.7 |

---

### 10. Deployment & DevOps [S] - 3 hours

| Task | Effort | Marker | Dependencies |
|------|--------|--------|--------------|
| 10.1 Vercel project setup | 0.5h | [S] | 1.1 |
| 10.2 Environment variables config | 0.5h | [S] | 10.1 |
| 10.3 Database provisioning | 0.5h | [S] | 10.2 |
| 10.4 Domain + SSL setup | 0.5h | [S] | 10.3 |
| 10.5 CI/CD pipeline (GitHub Actions) | 1h | [S] | All |

---

## Timeline (ASAP - 2 Week Target)

### Week 1
| Day | Focus | Tasks |
|-----|-------|-------|
| 1 | Setup + Schema | 1.x, 2.x |
| 2 | Public Pages | 3.x |
| 3-4 | Donation Flow | 4.x |
| 5 | i18n + Social | 5.x, 6.x |

### Week 2
| Day | Focus | Tasks |
|-----|-------|-------|
| 1-2 | Admin Dashboard | 7.x |
| 3 | Notifications | 8.x |
| 4 | Testing | 9.x |
| 5 | Deployment | 10.x |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Razorpay integration delays | Medium | High | Use sandbox early, have fallback UPI |
| Translation quality | Low | Medium | Use simple language, native review |
| Database hosting issues | Low | High | Use Vercel Postgres or Supabase |
| Payment failures in production | Medium | High | Thorough webhook testing |

---

## Resource Requirements

### Technical
- Node.js 18+ development environment
- PostgreSQL database (local + production)
- Razorpay test account
- Vercel account (free tier sufficient)
- Domain name (optional for v1)

### Human
- 1 Full-stack developer (primary)
- Native speakers for Hindi/Marathi review (optional)

---

## Parallelization Summary

**[P] Parallel Tasks:** 15 tasks (40%)
**[S] Sequential Tasks:** 25 tasks (60%)

**Optimization:** With proper parallelization, total calendar time can be reduced by ~30%.

---

## Confidence Levels

| Phase | Confidence | Notes |
|-------|------------|-------|
| Setup | 95% | Standard Next.js setup |
| Database | 90% | Simple schema |
| Public Pages | 85% | Standard components |
| Donation Flow | 75% | Razorpay integration complexity |
| Admin | 80% | Standard CRUD operations |
| Testing | 85% | Well-defined test cases |
| Deployment | 90% | Vercel simplifies this |

**Overall Confidence:** 80%

---

## Recommendations

1. **Start with Razorpay sandbox** - Test payment flow early
2. **Use Vercel Postgres** - Simplest deployment path
3. **Skip 80G receipts for v1** - Can add later
4. **Mobile-first development** - Primary user device
5. **Progressive enhancement** - Core donation works without JS

---

*Estimation completed: 2026-01-29*
*Next phase: Requirements Analysis*
