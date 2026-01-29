# Plugin Specification
## Charanvadi Temple Fundraiser

**Version:** 1.0.0
**Created:** 2026-01-29
**Status:** Final

---

## Table of Contents

1. [Overview](#1-overview)
2. [Functional Requirements](#2-functional-requirements)
3. [Non-Functional Requirements](#3-non-functional-requirements)
4. [User Stories](#4-user-stories)
5. [Acceptance Criteria](#5-acceptance-criteria)

---

## 1. Overview

### 1.1 Purpose
A web-based fundraising platform for the Charanvadi Temple construction project, enabling community members to donate online and track construction progress.

### 1.2 Scope
- Public donation website
- Admin dashboard for management
- Multi-language support (EN, HI, MR)
- Razorpay payment integration
- Real-time progress tracking

### 1.3 Target Users

| User Type | Description |
|-----------|-------------|
| Donor | Community members wanting to donate |
| Admin | Temple committee managing the campaign |
| Visitor | People viewing progress without donating |

### 1.4 Success Metrics
- Fundraising goal: ₹50,000
- Conversion rate: >5% of visitors
- Mobile usability: >90 score
- Page load: <2 seconds

---

## 2. Functional Requirements

### FR-001: Campaign Display

**Description:** Display campaign information prominently on homepage.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-001.1 | Display campaign title and description | P0 |
| FR-001.2 | Show temple images in hero section | P0 |
| FR-001.3 | Display fundraising goal amount | P0 |
| FR-001.4 | Show total amount raised | P0 |
| FR-001.5 | Show progress percentage | P0 |
| FR-001.6 | Show number of donors | P1 |
| FR-001.7 | Animate progress bar on load | P2 |

**Acceptance Criteria:**
- [ ] Campaign title visible above fold
- [ ] Progress bar shows accurate percentage
- [ ] Stats update within 60 seconds of donation
- [ ] Works on mobile viewport (360px+)

---

### FR-002: Donation Form

**Description:** Allow users to enter donation details and proceed to payment.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-002.1 | Amount input field (numeric, ₹) | P0 |
| FR-002.2 | Minimum amount: ₹1 | P0 |
| FR-002.3 | Maximum amount: ₹10,00,000 | P0 |
| FR-002.4 | Donor name field (required) | P0 |
| FR-002.5 | Donor email field (required, validated) | P0 |
| FR-002.6 | Donor phone field (optional, 10 digits) | P1 |
| FR-002.7 | Message field (optional, max 500 chars) | P2 |
| FR-002.8 | "Display on donor wall" checkbox (default: checked) | P1 |
| FR-002.9 | Quick amount buttons (₹101, ₹501, ₹1001, ₹5001) | P1 |
| FR-002.10 | Form validation with error messages | P0 |

**Acceptance Criteria:**
- [ ] All required fields validated before submit
- [ ] Email format validated (RFC 5322)
- [ ] Phone validated if entered (10 digits, starts 6-9)
- [ ] Amount validated (min/max, numeric)
- [ ] Errors displayed inline with fields
- [ ] Form accessible via keyboard
- [ ] Works in all three languages

---

### FR-003: Payment Processing

**Description:** Process payments securely via Razorpay.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-003.1 | Create Razorpay order on form submit | P0 |
| FR-003.2 | Open Razorpay Checkout modal | P0 |
| FR-003.3 | Support UPI, Cards, Netbanking, Wallets | P0 |
| FR-003.4 | Verify payment on completion | P0 |
| FR-003.5 | Handle payment success | P0 |
| FR-003.6 | Handle payment failure | P0 |
| FR-003.7 | Handle payment cancellation | P0 |
| FR-003.8 | Pre-fill donor details in Checkout | P1 |
| FR-003.9 | Show loading state during processing | P1 |

**Acceptance Criteria:**
- [ ] Razorpay Checkout opens correctly
- [ ] All payment methods available
- [ ] Successful payment creates donation record
- [ ] Failed payment shows error message
- [ ] User can retry after failure
- [ ] Webhook verifies payment authenticity

---

### FR-004: Payment Confirmation

**Description:** Confirm successful donations and notify donor.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-004.1 | Redirect to success page after payment | P0 |
| FR-004.2 | Display payment ID on success page | P0 |
| FR-004.3 | Display donation amount on success page | P0 |
| FR-004.4 | Send confirmation email to donor | P0 |
| FR-004.5 | Send notification email to admin | P1 |
| FR-004.6 | Show share buttons on success page | P1 |
| FR-004.7 | Provide "Back to campaign" link | P0 |

**Acceptance Criteria:**
- [ ] Success page loads immediately after payment
- [ ] Email sent within 1 minute of payment
- [ ] Email includes donation details
- [ ] Share buttons generate correct messages
- [ ] Page works without JavaScript

---

### FR-005: Donor Wall

**Description:** Display list of donors who chose to be public.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-005.1 | Display donor name | P0 |
| FR-005.2 | Display donation amount | P0 |
| FR-005.3 | Display relative time ("2 days ago") | P1 |
| FR-005.4 | Show only isPublic=true donations | P0 |
| FR-005.5 | Sort by most recent first | P0 |
| FR-005.6 | Paginate or "load more" (10 per page) | P1 |
| FR-005.7 | Show total donor count | P1 |
| FR-005.8 | Show "Anonymous" for hidden donors | P1 |

**Acceptance Criteria:**
- [ ] Only public donations displayed
- [ ] Private donors not visible at all
- [ ] List updates with new donations
- [ ] Performance acceptable with 100+ donors

---

### FR-006: Gallery

**Description:** Display construction progress photos.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-006.1 | Display images in grid layout | P0 |
| FR-006.2 | Show image captions | P1 |
| FR-006.3 | Open lightbox on click | P1 |
| FR-006.4 | Navigate between images in lightbox | P2 |
| FR-006.5 | Lazy load images below fold | P1 |
| FR-006.6 | Responsive grid (3/2/1 columns) | P0 |

**Acceptance Criteria:**
- [ ] Images display correctly in grid
- [ ] Lightbox works on desktop and mobile
- [ ] Page loads fast even with many images
- [ ] Alt text present for accessibility

---

### FR-007: Progress Updates

**Description:** Display timeline of construction updates.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-007.1 | Display updates in timeline format | P0 |
| FR-007.2 | Show update title | P0 |
| FR-007.3 | Show update content (rich text) | P0 |
| FR-007.4 | Show update date | P0 |
| FR-007.5 | Show optional image | P1 |
| FR-007.6 | Sort by most recent first | P0 |

**Acceptance Criteria:**
- [ ] Updates display chronologically
- [ ] Rich text rendered correctly
- [ ] Images optimized and lazy loaded
- [ ] Works on all device sizes

---

### FR-008: Multi-Language Support

**Description:** Support English, Hindi, and Marathi languages.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-008.1 | Language switcher in header | P0 |
| FR-008.2 | Persist language preference | P1 |
| FR-008.3 | Translate all static text | P0 |
| FR-008.4 | Use locale-appropriate number formatting | P1 |
| FR-008.5 | Use locale-appropriate date formatting | P1 |
| FR-008.6 | URL-based locale (/en/, /hi/, /mr/) | P0 |

**Acceptance Criteria:**
- [ ] All UI text translatable
- [ ] No hardcoded strings in components
- [ ] Language switch doesn't lose page state
- [ ] SEO-friendly URLs per locale
- [ ] Correct fonts for Devanagari script

---

### FR-009: Social Sharing

**Description:** Enable sharing campaign on social media.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-009.1 | WhatsApp share button | P0 |
| FR-009.2 | Facebook share button | P1 |
| FR-009.3 | Twitter/X share button | P1 |
| FR-009.4 | Copy link button | P1 |
| FR-009.5 | Pre-fill share message | P0 |
| FR-009.6 | Include campaign URL in share | P0 |
| FR-009.7 | Track share clicks (analytics) | P2 |

**Acceptance Criteria:**
- [ ] WhatsApp opens with pre-filled message
- [ ] Share message includes campaign URL
- [ ] Message translated per locale
- [ ] Works on mobile (app opens)
- [ ] Works on desktop (web version)

---

### FR-010: Admin Authentication

**Description:** Secure admin area with login.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-010.1 | Admin login page | P0 |
| FR-010.2 | Email/password authentication | P0 |
| FR-010.3 | Secure session management | P0 |
| FR-010.4 | Logout functionality | P0 |
| FR-010.5 | Protected admin routes | P0 |
| FR-010.6 | Password hashing (bcrypt) | P0 |
| FR-010.7 | Session timeout (24 hours) | P1 |

**Acceptance Criteria:**
- [ ] Admin pages inaccessible without login
- [ ] Invalid credentials show error
- [ ] Session persists across page reload
- [ ] Logout clears session completely
- [ ] Password never stored in plain text

---

### FR-011: Admin Dashboard

**Description:** Overview of campaign performance.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-011.1 | Display total raised amount | P0 |
| FR-011.2 | Display goal amount | P0 |
| FR-011.3 | Display donor count | P0 |
| FR-011.4 | Display progress percentage | P0 |
| FR-011.5 | Show recent donations list | P0 |
| FR-011.6 | Show donations over time chart | P2 |
| FR-011.7 | Export donations to CSV | P1 |

**Acceptance Criteria:**
- [ ] Dashboard loads within 3 seconds
- [ ] Stats accurate and up-to-date
- [ ] Recent donations show last 10
- [ ] CSV export includes all donation data

---

### FR-012: Admin Donation Management

**Description:** View and manage donations.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-012.1 | List all donations with pagination | P0 |
| FR-012.2 | Filter by status | P1 |
| FR-012.3 | Filter by date range | P2 |
| FR-012.4 | Search by donor name/email | P1 |
| FR-012.5 | View donation details | P0 |
| FR-012.6 | Update donation status | P1 |
| FR-012.7 | Delete donation (soft delete) | P2 |

**Acceptance Criteria:**
- [ ] Pagination works correctly
- [ ] Filters apply correctly
- [ ] Search is case-insensitive
- [ ] Status changes logged

---

### FR-013: Admin Gallery Management

**Description:** Upload and manage gallery images.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-013.1 | Upload new images | P0 |
| FR-013.2 | Add caption to images | P1 |
| FR-013.3 | Reorder images | P2 |
| FR-013.4 | Delete images | P0 |
| FR-013.5 | Image size limit (5MB) | P0 |
| FR-013.6 | Supported formats: JPEG, PNG, WebP | P0 |

**Acceptance Criteria:**
- [ ] Upload works for valid files
- [ ] Oversized files rejected with error
- [ ] Invalid formats rejected
- [ ] Uploaded images appear in gallery

---

### FR-014: Admin Updates Management

**Description:** Create and manage progress updates.

**Requirements:**
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-014.1 | Create new update | P0 |
| FR-014.2 | Edit existing update | P0 |
| FR-014.3 | Delete update | P0 |
| FR-014.4 | Rich text editor for content | P1 |
| FR-014.5 | Add optional image to update | P1 |

**Acceptance Criteria:**
- [ ] New updates appear in timeline
- [ ] Edits reflect immediately
- [ ] Deleted updates removed from timeline
- [ ] Rich text preserved correctly

---

## 3. Non-Functional Requirements

### NFR-001: Performance

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-001.1 | First Contentful Paint | <1.5s |
| NFR-001.2 | Largest Contentful Paint | <2.5s |
| NFR-001.3 | Time to Interactive | <3s |
| NFR-001.4 | Initial bundle size | <150KB gzipped |
| NFR-001.5 | Image optimization | WebP, responsive |

---

### NFR-002: Security

| ID | Requirement | Details |
|----|-------------|---------|
| NFR-002.1 | HTTPS only | All traffic encrypted |
| NFR-002.2 | Payment security | Razorpay handles card data |
| NFR-002.3 | Webhook verification | Signature validation |
| NFR-002.4 | Input sanitization | All user inputs |
| NFR-002.5 | SQL injection prevention | Parameterized queries (Prisma) |
| NFR-002.6 | XSS prevention | React escaping, CSP |
| NFR-002.7 | CSRF protection | Verify origin |
| NFR-002.8 | Rate limiting | API routes limited |

---

### NFR-003: Accessibility

| ID | Requirement | Standard |
|----|-------------|----------|
| NFR-003.1 | Color contrast | WCAG 2.1 AA (4.5:1) |
| NFR-003.2 | Keyboard navigation | Full support |
| NFR-003.3 | Screen reader | ARIA labels |
| NFR-003.4 | Focus indicators | Visible |
| NFR-003.5 | Form labels | Associated with inputs |
| NFR-003.6 | Alt text | All images |

---

### NFR-004: Reliability

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-004.1 | Uptime | 99.9% |
| NFR-004.2 | Error handling | Graceful degradation |
| NFR-004.3 | Payment retry | Webhook retry handling |
| NFR-004.4 | Data backup | Daily automated |

---

### NFR-005: Scalability

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-005.1 | Concurrent users | 100+ |
| NFR-005.2 | Donations per day | 500+ |
| NFR-005.3 | Gallery images | 100+ |
| NFR-005.4 | Database size | 10GB+ |

---

### NFR-006: Compatibility

| ID | Requirement | Support |
|----|-------------|---------|
| NFR-006.1 | Chrome | Latest 2 versions |
| NFR-006.2 | Firefox | Latest 2 versions |
| NFR-006.3 | Safari | Latest 2 versions |
| NFR-006.4 | Edge | Latest 2 versions |
| NFR-006.5 | Mobile browsers | Chrome, Safari |
| NFR-006.6 | Minimum viewport | 360px |

---

## 4. User Stories

### US-001: Donor Makes Donation
**As a** community member,
**I want to** donate to the temple construction,
**So that** I can contribute to our sacred space.

**Acceptance Criteria:**
- I can enter any amount above ₹1
- I can provide my contact details
- I can choose to display my name publicly
- I receive confirmation after payment
- I can share my donation on WhatsApp

---

### US-002: Visitor Views Progress
**As a** community member,
**I want to** see the construction progress,
**So that** I can stay updated on the project.

**Acceptance Criteria:**
- I can see the fundraising progress
- I can view gallery photos
- I can read progress updates
- I can see who has donated

---

### US-003: Admin Manages Campaign
**As an** admin,
**I want to** manage the campaign,
**So that** I can keep the website updated.

**Acceptance Criteria:**
- I can log in securely
- I can view all donations
- I can upload new photos
- I can post updates
- I can export donation data

---

### US-004: Donor Shares Campaign
**As a** donor,
**I want to** share the campaign,
**So that** more people can contribute.

**Acceptance Criteria:**
- I can share on WhatsApp with pre-filled message
- I can share on Facebook
- I can copy the campaign link
- The shared link works correctly

---

### US-005: Visitor Changes Language
**As a** Hindi-speaking visitor,
**I want to** view the website in Hindi,
**So that** I can understand it better.

**Acceptance Criteria:**
- I can switch to Hindi from header
- All text displays in Hindi
- Numbers formatted correctly
- My preference is remembered

---

## 5. Acceptance Criteria Summary

### Critical (P0) - Must Have
- [ ] Campaign info displays correctly
- [ ] Donation form validates and submits
- [ ] Razorpay payment works end-to-end
- [ ] Success/failure pages function
- [ ] Donor wall shows public donations
- [ ] Admin can log in
- [ ] Admin can view donations
- [ ] Multi-language switching works
- [ ] Mobile responsive design

### High (P1) - Should Have
- [ ] Email notifications sent
- [ ] Gallery with lightbox
- [ ] Progress updates timeline
- [ ] Social sharing buttons
- [ ] Admin gallery management
- [ ] Admin updates management
- [ ] CSV export

### Medium (P2) - Nice to Have
- [ ] Animated progress bar
- [ ] Donations chart
- [ ] Advanced filtering
- [ ] Image reordering
- [ ] Share analytics

---

## Appendix A: Error Messages

| Code | Message (EN) | Message (HI) | Message (MR) |
|------|--------------|--------------|--------------|
| E001 | Please enter a valid amount | कृपया एक वैध राशि दर्ज करें | कृपया वैध रक्कम प्रविष्ट करा |
| E002 | Minimum donation is ₹1 | न्यूनतम दान ₹1 है | किमान देणगी ₹1 आहे |
| E003 | Please enter your name | कृपया अपना नाम दर्ज करें | कृपया तुमचे नाव प्रविष्ट करा |
| E004 | Please enter a valid email | कृपया एक वैध ईमेल दर्ज करें | कृपया वैध ईमेल प्रविष्ट करा |
| E005 | Payment failed. Please try again | भुगतान विफल। कृपया पुनः प्रयास करें | पेमेंट अयशस्वी. कृपया पुन्हा प्रयत्न करा |
| E006 | Invalid phone number | अमान्य फोन नंबर | अवैध फोन नंबर |

---

## Appendix B: Share Messages

### WhatsApp (English)
```
🙏 Help us build the Charanvadi Temple!

We're raising ₹50,000 for our community temple.
Every contribution matters!

Donate now: [URL]

#CharanvadiTemple #Community
```

### WhatsApp (Hindi)
```
🙏 चरणवाड़ी मंदिर निर्माण में सहयोग करें!

हम अपने सामुदायिक मंदिर के लिए ₹50,000 जुटा रहे हैं।
हर योगदान मायने रखता है!

अभी दान करें: [URL]

#चरणवाड़ीमंदिर #समुदाय
```

### WhatsApp (Marathi)
```
🙏 चरणवाडी मंदिर बांधण्यासाठी मदत करा!

आम्ही आमच्या सामुदायिक मंदिरासाठी ₹50,000 जमा करत आहोत.
प्रत्येक योगदान महत्त्वाचे आहे!

आता दान करा: [URL]

#चरणवाडीमंदिर #समुदाय
```

---

*Specification completed: 2026-01-29*
