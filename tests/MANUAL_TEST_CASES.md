# Manual Test Cases
## Charanvadi Temple Fundraiser

**Version:** 1.0.0
**Created:** 2026-01-29

---

## Traceability Matrix

| FR | Test Cases |
|----|------------|
| FR-001 | TC-001, TC-002, TC-003 |
| FR-002 | TC-010, TC-011, TC-012, TC-013, TC-014, TC-015 |
| FR-003 | TC-020, TC-021, TC-022, TC-023 |
| FR-004 | TC-030, TC-031, TC-032 |
| FR-005 | TC-040, TC-041, TC-042 |
| FR-006 | TC-050, TC-051 |
| FR-007 | TC-060, TC-061 |
| FR-008 | TC-070, TC-071, TC-072 |
| FR-009 | TC-080, TC-081 |
| FR-010 | TC-090, TC-091, TC-092, TC-093 |
| FR-011 | TC-100, TC-101 |
| FR-012 | TC-110, TC-111 |
| FR-013 | TC-120, TC-121 |
| FR-014 | TC-130, TC-131 |

---

## Test Cases

### Campaign Display (FR-001)

#### TC-001: Display Campaign Progress
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to homepage | Page loads successfully |
| 2 | Observe hero section | Campaign title visible |
| 3 | Observe progress bar | Progress bar shows percentage |
| 4 | Observe stats | Total raised, goal, donors visible |

**Pass Criteria:** All stats display correctly and match database values

---

#### TC-002: Progress Bar Animation
**Priority:** P2
**Category:** UI/UX

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Clear browser cache | Cache cleared |
| 2 | Load homepage | Page loads |
| 3 | Observe progress bar | Bar animates from 0 to current % |

**Pass Criteria:** Smooth animation over ~1 second

---

#### TC-003: Mobile Campaign View
**Priority:** P0
**Category:** Responsive

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open browser dev tools | Mobile view enabled |
| 2 | Set viewport to 360px | Viewport resized |
| 3 | Load homepage | Page loads |
| 4 | Verify layout | All elements visible, no overflow |

**Pass Criteria:** Content fits mobile viewport, CTA visible

---

### Donation Form (FR-002)

#### TC-010: Valid Donation Submission
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to donate section | Form visible |
| 2 | Enter amount: 501 | Amount accepted |
| 3 | Enter name: "Test User" | Name accepted |
| 4 | Enter email: test@example.com | Email accepted |
| 5 | Click "Pay" button | Razorpay opens |

**Pass Criteria:** Form submits, payment modal opens

---

#### TC-011: Minimum Amount Validation
**Priority:** P0
**Category:** Validation

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Enter amount: 0 | Error shown |
| 2 | Enter amount: -1 | Error shown |
| 3 | Enter amount: 0.5 | Error shown (must be ≥1) |
| 4 | Enter amount: 1 | Accepted |

**Pass Criteria:** Amounts below ₹1 rejected with error message

---

#### TC-012: Email Validation
**Priority:** P0
**Category:** Validation

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Enter email: "invalid" | Error: invalid email |
| 2 | Enter email: "test@" | Error: invalid email |
| 3 | Enter email: "@test.com" | Error: invalid email |
| 4 | Enter email: "test@test.com" | Accepted |

**Pass Criteria:** Invalid emails rejected with clear error

---

#### TC-013: Phone Validation
**Priority:** P1
**Category:** Validation

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Enter phone: "12345" | Error: invalid phone |
| 2 | Enter phone: "1234567890" | Error: must start 6-9 |
| 3 | Enter phone: "9876543210" | Accepted |
| 4 | Leave phone empty | Accepted (optional) |

**Pass Criteria:** Phone validated if entered, optional field

---

#### TC-014: Quick Amount Buttons
**Priority:** P1
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click ₹101 button | Amount field shows 101 |
| 2 | Click ₹501 button | Amount field shows 501 |
| 3 | Click ₹1001 button | Amount field shows 1001 |
| 4 | Manually enter 777 | Amount field shows 777 |

**Pass Criteria:** Quick buttons populate amount, manual entry works

---

#### TC-015: Required Fields Empty
**Priority:** P0
**Category:** Validation

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Leave all fields empty | - |
| 2 | Click "Pay" button | Errors shown for all required |
| 3 | Fill amount only | Errors for name, email |
| 4 | Fill all required | Form submits |

**Pass Criteria:** All required fields validated before submit

---

### Payment Processing (FR-003)

#### TC-020: Successful UPI Payment
**Priority:** P0
**Category:** Payment

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Complete donation form | Form filled |
| 2 | Click "Pay" | Razorpay opens |
| 3 | Select UPI | UPI options shown |
| 4 | Complete payment (test mode) | Payment succeeds |
| 5 | Observe redirect | Success page shown |

**Pass Criteria:** Payment completes, donation recorded

---

#### TC-021: Failed Payment
**Priority:** P0
**Category:** Payment

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Complete donation form | Form filled |
| 2 | Click "Pay" | Razorpay opens |
| 3 | Use failing test card | Payment fails |
| 4 | Observe result | Error message shown |

**Pass Criteria:** Failure handled gracefully, can retry

---

#### TC-022: Payment Cancellation
**Priority:** P0
**Category:** Payment

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open Razorpay Checkout | Modal open |
| 2 | Click X to close | Modal closes |
| 3 | Observe page | Back to form, can retry |

**Pass Criteria:** User can cancel and retry

---

#### TC-023: Webhook Payment Verification
**Priority:** P0
**Category:** Security

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Complete test payment | Payment done |
| 2 | Check database | Donation record created |
| 3 | Verify status | Status = COMPLETED |
| 4 | Verify Razorpay IDs | Order and payment IDs stored |

**Pass Criteria:** Webhook processes payment, record accurate

---

### Payment Confirmation (FR-004)

#### TC-030: Success Page Display
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Complete successful payment | Redirect to success |
| 2 | Observe page content | Thank you message |
| 3 | Verify amount shown | Matches payment |
| 4 | Verify payment ID | Razorpay ID displayed |

**Pass Criteria:** All payment details shown correctly

---

#### TC-031: Confirmation Email
**Priority:** P0
**Category:** Notification

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Complete donation | Payment done |
| 2 | Check email inbox | Email received |
| 3 | Verify email content | Amount, name, ID correct |

**Pass Criteria:** Email received within 1 minute, accurate content

---

#### TC-032: Share After Donation
**Priority:** P1
**Category:** Social

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Reach success page | Page loaded |
| 2 | Click WhatsApp share | WhatsApp opens |
| 3 | Verify message | Pre-filled correctly |

**Pass Criteria:** Share opens correct app with message

---

### Donor Wall (FR-005)

#### TC-040: Public Donor Display
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Make public donation | isPublic = true |
| 2 | View donor wall | Donor visible |
| 3 | Verify details | Name, amount, time shown |

**Pass Criteria:** Public donors displayed correctly

---

#### TC-041: Private Donor Hidden
**Priority:** P0
**Category:** Privacy

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Make donation, uncheck public | isPublic = false |
| 2 | View donor wall | Donor NOT visible |
| 3 | Check total count | Still incremented |

**Pass Criteria:** Private donors completely hidden

---

#### TC-042: Donor Wall Pagination
**Priority:** P1
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Have 15+ donations | Data exists |
| 2 | View donor wall | First 10 shown |
| 3 | Click "Load More" | Next 5 loaded |

**Pass Criteria:** Pagination works, loads more donors

---

### Gallery (FR-006)

#### TC-050: Gallery Display
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to gallery | Gallery page loads |
| 2 | Observe images | Grid layout displayed |
| 3 | Click image | Lightbox opens |
| 4 | Navigate in lightbox | Next/prev works |

**Pass Criteria:** Images display, lightbox functional

---

#### TC-051: Gallery Responsive
**Priority:** P0
**Category:** Responsive

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | View on desktop | 3 columns |
| 2 | View on tablet | 2 columns |
| 3 | View on mobile | 1 column |

**Pass Criteria:** Grid adjusts to viewport

---

### Progress Updates (FR-007)

#### TC-060: Updates Timeline Display
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to updates | Updates page loads |
| 2 | Observe timeline | Updates in order |
| 3 | Verify content | Title, date, text visible |

**Pass Criteria:** Timeline displays correctly

---

#### TC-061: Update with Image
**Priority:** P1
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | View update with image | Update visible |
| 2 | Observe image | Image loads correctly |
| 3 | Verify responsiveness | Image fits container |

**Pass Criteria:** Images in updates display correctly

---

### Multi-Language (FR-008)

#### TC-070: Language Switch to Hindi
**Priority:** P0
**Category:** i18n

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click language switcher | Options shown |
| 2 | Select Hindi | Page reloads |
| 3 | Verify URL | Shows /hi/ prefix |
| 4 | Verify text | All in Hindi |

**Pass Criteria:** Full Hindi translation works

---

#### TC-071: Language Switch to Marathi
**Priority:** P0
**Category:** i18n

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Select Marathi | Page reloads |
| 2 | Verify URL | Shows /mr/ prefix |
| 3 | Verify text | All in Marathi |

**Pass Criteria:** Full Marathi translation works

---

#### TC-072: Language Persistence
**Priority:** P1
**Category:** i18n

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Switch to Hindi | Language set |
| 2 | Navigate to another page | Stay in Hindi |
| 3 | Close and reopen browser | Hindi preserved |

**Pass Criteria:** Language preference persists

---

### Social Sharing (FR-009)

#### TC-080: WhatsApp Share
**Priority:** P0
**Category:** Social

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click WhatsApp button | WhatsApp opens |
| 2 | Verify message | Pre-filled text correct |
| 3 | Verify URL | Campaign URL included |

**Pass Criteria:** WhatsApp opens with correct message

---

#### TC-081: Copy Link
**Priority:** P1
**Category:** Social

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click Copy Link button | Link copied |
| 2 | Toast/notification | "Link copied" shown |
| 3 | Paste in new tab | Correct URL |

**Pass Criteria:** Link copied to clipboard

---

### Admin Authentication (FR-010)

#### TC-090: Admin Login Success
**Priority:** P0
**Category:** Security

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to /admin | Login page shown |
| 2 | Enter valid credentials | - |
| 3 | Click Login | Dashboard loads |
| 4 | Verify session | Logged in state |

**Pass Criteria:** Valid credentials allow access

---

#### TC-091: Admin Login Failure
**Priority:** P0
**Category:** Security

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Enter wrong password | - |
| 2 | Click Login | Error shown |
| 3 | Verify | Still on login page |

**Pass Criteria:** Invalid credentials rejected

---

#### TC-092: Admin Route Protection
**Priority:** P0
**Category:** Security

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Logout or clear session | Not logged in |
| 2 | Navigate to /admin/donations | Redirect to login |

**Pass Criteria:** Protected routes inaccessible without auth

---

#### TC-093: Admin Logout
**Priority:** P0
**Category:** Security

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | While logged in, click Logout | Session ends |
| 2 | Try accessing /admin | Redirect to login |

**Pass Criteria:** Logout clears session completely

---

### Admin Dashboard (FR-011)

#### TC-100: Dashboard Stats
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Login and view dashboard | Stats visible |
| 2 | Verify total raised | Matches donations sum |
| 3 | Verify donor count | Matches unique donors |

**Pass Criteria:** Stats accurate and current

---

#### TC-101: CSV Export
**Priority:** P1
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click Export CSV | Download starts |
| 2 | Open CSV file | Data present |
| 3 | Verify content | All donations included |

**Pass Criteria:** CSV contains all donation data

---

### Admin Donation Management (FR-012)

#### TC-110: View Donations List
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Navigate to Donations | List loads |
| 2 | Observe columns | Name, amount, date, status |
| 3 | Click a donation | Details shown |

**Pass Criteria:** All donations visible with details

---

#### TC-111: Search Donations
**Priority:** P1
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Enter search term | Filter applies |
| 2 | Search by name | Matching results |
| 3 | Search by email | Matching results |

**Pass Criteria:** Search works case-insensitive

---

### Admin Gallery Management (FR-013)

#### TC-120: Upload Image
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click Upload | File picker opens |
| 2 | Select valid image | Image uploads |
| 3 | Add caption | Caption saved |
| 4 | View gallery | Image appears |

**Pass Criteria:** Image uploads and displays

---

#### TC-121: Delete Image
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click Delete on image | Confirmation shown |
| 2 | Confirm delete | Image removed |
| 3 | View gallery | Image gone |

**Pass Criteria:** Image removed from gallery

---

### Admin Updates Management (FR-014)

#### TC-130: Create Update
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click New Update | Form shown |
| 2 | Enter title and content | - |
| 3 | Save | Update created |
| 4 | View timeline | Update appears |

**Pass Criteria:** New update visible in timeline

---

#### TC-131: Edit Update
**Priority:** P0
**Category:** Functional

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Click Edit on update | Form with data |
| 2 | Modify content | - |
| 3 | Save | Changes saved |
| 4 | View timeline | Updated content |

**Pass Criteria:** Edits reflected correctly

---

## Priority Summary

| Priority | Count | Description |
|----------|-------|-------------|
| P0 | 28 | Critical - Must pass for release |
| P1 | 10 | High - Should pass |
| P2 | 2 | Medium - Nice to have |

---

*Test cases completed: 2026-01-29*
