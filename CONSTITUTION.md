# Project Constitution
## Charanvadi Temple Fundraiser

**Version:** 1.0.0
**Established:** 2026-01-29
**Project Type:** Next.js Fundraising Application

---

## Preamble

This constitution establishes the governance framework for the Charanvadi Temple Fundraiser project. It defines the principles, standards, and processes that all contributors must follow to ensure consistent, high-quality, and secure development.

---

## Article I: Project Mission

### Section 1.1 - Purpose
To create a transparent, secure, and user-friendly fundraising platform for the Charanvadi Temple construction project in Wada, Maharashtra.

### Section 1.2 - Core Values
1. **Transparency** - All donations and progress publicly visible
2. **Accessibility** - Usable by all, regardless of technical ability
3. **Trust** - Secure handling of payments and personal data
4. **Inclusivity** - Multi-language support (English, Hindi, Marathi)

### Section 1.3 - Success Metrics
- Fundraising goal achievement: ₹50,000
- Page load time: <2 seconds
- Mobile usability score: >90
- Accessibility compliance: WCAG 2.1 AA

---

## Article II: Specification Authority

### Section 2.1 - Spec-First Development
No code shall be written without a corresponding specification. All features must trace to:
- Functional Requirement (FR-xxx)
- Non-Functional Requirement (NFR-xxx)
- Test Case (TC-xxx)

### Section 2.2 - Specification Hierarchy
1. **CONSTITUTION.md** - Supreme governance (this document)
2. **specs/SPECIFICATION.md** - Functional & non-functional requirements
3. **docs/ARCHITECTURE.md** - Technical decisions
4. **tests/MANUAL_TEST_CASES.md** - Acceptance criteria

### Section 2.3 - Change Process
Specifications may only be modified through:
1. Issue creation with justification
2. Review by project maintainer
3. Update of all affected documents
4. Re-validation of test cases

---

## Article III: Code Standards

### Section 3.1 - Language & Framework Standards
| Technology | Standard | Enforcement |
|------------|----------|-------------|
| TypeScript | Strict mode, no `any` | ESLint + tsc |
| React | Functional components, hooks | ESLint rules |
| Next.js | App Router patterns | Manual review |
| CSS | Tailwind utility-first | Stylelint |

### Section 3.2 - Naming Conventions
- **Files:** kebab-case (`donation-form.tsx`)
- **Components:** PascalCase (`DonationForm`)
- **Functions:** camelCase (`handleSubmit`)
- **Constants:** SCREAMING_SNAKE_CASE (`MAX_AMOUNT`)
- **Types/Interfaces:** PascalCase with prefix (`IDonation`, `TDonorInfo`)

### Section 3.3 - Code Organization
```
src/
├── app/          # Routes only, minimal logic
├── components/   # Reusable UI components
├── lib/          # Business logic and utilities
├── hooks/        # Custom React hooks
├── types/        # TypeScript definitions
└── styles/       # Global styles only
```

---

## Article IV: Security Requirements

### Section 4.1 - Non-Negotiable Security Rules
1. **No secrets in client code** - All API keys server-side only
2. **Input validation** - All user inputs validated and sanitized
3. **Payment security** - Razorpay webhook signature verification mandatory
4. **HTTPS only** - All production traffic encrypted
5. **CSP headers** - Content Security Policy enforced

### Section 4.2 - Data Protection
- PAN/personal data encrypted at rest
- Minimal data collection principle
- No third-party analytics without consent
- Data retention policy: 7 years (tax compliance)

### Section 4.3 - Security Review
Every PR must confirm:
- [ ] No hardcoded credentials
- [ ] User inputs sanitized
- [ ] SQL/NoSQL injection prevented
- [ ] XSS vectors eliminated
- [ ] CSRF protection in place

---

## Article V: Testing Requirements

### Section 5.1 - Test Coverage Mandates
| Test Type | Minimum Coverage | Tools |
|-----------|------------------|-------|
| Unit Tests | 80% | Vitest |
| Integration | Key flows | Vitest |
| E2E | P0 scenarios | Playwright |

### Section 5.2 - Test-First Principle
For new features:
1. Write test cases (TC-xxx) from specification
2. Implement tests (failing)
3. Write implementation code
4. Verify tests pass
5. Refactor if needed

### Section 5.3 - Test Naming
Format: `[Unit/Integration/E2E]-[Feature]-[Scenario]`
Example: `E2E-Donation-SuccessfulPayment`

---

## Article VI: Performance Standards

### Section 6.1 - Core Web Vitals Targets
| Metric | Target | Maximum |
|--------|--------|---------|
| LCP | <2.0s | 2.5s |
| FID | <50ms | 100ms |
| CLS | <0.05 | 0.1 |
| TTFB | <200ms | 500ms |

### Section 6.2 - Bundle Size Limits
| Asset | Maximum Size |
|-------|--------------|
| Initial JS | 150KB gzipped |
| Total JS | 300KB gzipped |
| Images | WebP, <100KB each |
| Fonts | WOFF2 only |

### Section 6.3 - Performance Monitoring
- Lighthouse CI in GitHub Actions
- Vercel Analytics for production
- Alert on >10% regression

---

## Article VII: Internationalization

### Section 7.1 - Supported Languages
| Code | Language | Status |
|------|----------|--------|
| en | English | Primary |
| hi | Hindi | Required |
| mr | Marathi | Required |

### Section 7.2 - i18n Rules
1. No hardcoded strings in components
2. Use `next-intl` for all user-facing text
3. Translations reviewed by native speakers
4. RTL support not required (all LTR languages)

### Section 7.3 - Translation Process
1. Add key to `messages/en.json`
2. Add translations to `hi.json` and `mr.json`
3. Test in all three locales
4. Verify no truncation/overflow

---

## Article VIII: Documentation Standards

### Section 8.1 - Required Documentation
| Document | Location | Update Trigger |
|----------|----------|----------------|
| API docs | `docs/API.md` | API changes |
| Component docs | JSDoc in files | Component changes |
| Setup guide | `README.md` | Dependency changes |
| Changelog | `CHANGELOG.md` | Every release |

### Section 8.2 - Code Comments
- **Required:** Complex business logic
- **Required:** Non-obvious workarounds
- **Forbidden:** Obvious code explanations
- **Format:** JSDoc for functions, inline for logic

### Section 8.3 - Commit Messages
Format: `<type>(<scope>): <description> [FR-xxx]`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Example: `feat(donation): add Razorpay integration [FR-001]`

---

## Article IX: Review & Governance

### Section 9.1 - Code Review Requirements
All code changes require:
1. Passing CI checks (lint, type-check, tests)
2. No security vulnerabilities
3. Specification compliance verified
4. Performance impact assessed

### Section 9.2 - Merge Criteria
- [ ] All CI checks passing
- [ ] No unresolved review comments
- [ ] Documentation updated
- [ ] Changelog entry added (if user-facing)

### Section 9.3 - Release Process
1. All features complete per specification
2. All tests passing
3. Security audit completed
4. Performance benchmarks met
5. Documentation reviewed
6. Stakeholder approval

---

## Amendments

This constitution may be amended by:
1. Documenting the proposed change
2. Assessing impact on existing code
3. Updating all affected specifications
4. Obtaining maintainer approval

---

## Signatures

**Project Maintainer:** _________________________
**Date:** 2026-01-29

---

*This constitution is binding for all contributors to the Charanvadi Temple Fundraiser project.*
