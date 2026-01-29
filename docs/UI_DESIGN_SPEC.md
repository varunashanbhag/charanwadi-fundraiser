# UI/UX Design Specification
## Charanvadi Temple Fundraiser

**Version:** 1.0.0
**Created:** 2026-01-29

---

## Design Philosophy

### Core Principles
1. **Trust & Transparency** - Clear progress, visible donors
2. **Simplicity** - Minimal steps to donate
3. **Cultural Resonance** - Temple aesthetics, spiritual colors
4. **Mobile-First** - Primary device for Indian donors
5. **Accessibility** - WCAG 2.1 AA compliance

---

## Color Palette

### Primary Colors
| Name | Hex | Usage |
|------|-----|-------|
| Saffron | `#FF6B00` | Primary CTA, highlights |
| Temple Gold | `#D4A337` | Accents, progress bar |
| Sacred White | `#FFFEF7` | Background |
| Deep Maroon | `#8B0000` | Secondary text, borders |

### Neutral Colors
| Name | Hex | Usage |
|------|-----|-------|
| Text Primary | `#1A1A1A` | Body text |
| Text Secondary | `#666666` | Muted text |
| Border | `#E5E5E5` | Dividers, borders |
| Background Alt | `#FFF8F0` | Cards, sections |

### Semantic Colors
| Name | Hex | Usage |
|------|-----|-------|
| Success | `#22C55E` | Payment success |
| Error | `#EF4444` | Validation errors |
| Warning | `#F59E0B` | Warnings |

---

## Typography

### Font Family
- **Primary:** `Noto Sans` (supports Devanagari)
- **Fallback:** `system-ui, sans-serif`

### Font Sizes
| Name | Size | Line Height | Usage |
|------|------|-------------|-------|
| Hero | 48px / 3rem | 1.2 | Main heading |
| H1 | 36px / 2.25rem | 1.3 | Page titles |
| H2 | 28px / 1.75rem | 1.4 | Section titles |
| H3 | 20px / 1.25rem | 1.5 | Subsections |
| Body | 16px / 1rem | 1.6 | Paragraphs |
| Small | 14px / 0.875rem | 1.5 | Captions |

---

## Spacing System

Base unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight spacing |
| sm | 8px | Component internal |
| md | 16px | Standard spacing |
| lg | 24px | Section spacing |
| xl | 32px | Large gaps |
| 2xl | 48px | Hero sections |

---

## Component Specifications

### 1. Header / Navigation

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]   [Home] [About] [Gallery] [Updates]   [🌐 EN ▼] [Donate] │
└─────────────────────────────────────────────────────────────┘
```

**Specifications:**
- Height: 64px (mobile: 56px)
- Sticky on scroll
- Logo: Temple silhouette with name
- Language switcher: dropdown with flags
- Donate button: Saffron CTA, always visible

---

### 2. Hero Section

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│            [Temple Construction Image/Carousel]             │
│                                                             │
│    ═══════════════════════════════════════════════════     │
│    "Help Us Build the Charanvadi Temple"                   │
│    ─────────────────────────────────────                   │
│    Join our community in building a sacred space           │
│                                                             │
│    [████████████████████░░░░░░░░] 72% funded               │
│    ₹36,000 raised of ₹50,000 goal                          │
│                                                             │
│              [ Donate Now - ₹ ]                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Specifications:**
- Full width, min-height 60vh
- Background: Temple image with overlay
- Progress bar: Gold fill on muted background
- Stats: Large, bold numbers
- CTA: Large saffron button

---

### 3. Progress Bar Component

```
┌─────────────────────────────────────────┐
│  ████████████████████░░░░░░░░░░  72%   │
│  ₹36,000 raised of ₹50,000 goal         │
│  42 generous donors                      │
└─────────────────────────────────────────┘
```

**Specifications:**
- Height: 12px
- Border radius: 6px
- Animation: Width transition on load
- Colors: Gold fill, gray background
- Text below: Amount, percentage, donors

---

### 4. Donation Form

```
┌─────────────────────────────────────────┐
│           Make a Donation                │
├─────────────────────────────────────────┤
│                                          │
│  Amount (₹): [___________________]       │
│                                          │
│  Suggested:  [₹101] [₹501] [₹1001]      │
│                                          │
│  ─────────────────────────────────────  │
│                                          │
│  Your Name:  [___________________]       │
│  Email:      [___________________]       │
│  Phone:      [___________________]       │
│  Message:    [___________________]       │
│              (optional)                  │
│                                          │
│  [ ] Display my name on donor wall       │
│                                          │
│        [ Pay ₹501 via Razorpay ]         │
│                                          │
└─────────────────────────────────────────┘
```

**Specifications:**
- Card style with shadow
- Amount field: Large, prominent
- Quick amount buttons: Row of chips
- Personal details: Standard form fields
- Display preference: Checkbox
- Submit: Full-width saffron button

---

### 5. Donor Wall

```
┌─────────────────────────────────────────┐
│        Our Generous Donors               │
├─────────────────────────────────────────┤
│                                          │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│  │ 🙏      │ │ 🙏      │ │ 🙏      │   │
│  │ Ramesh  │ │ Priya   │ │ Suresh  │   │
│  │ ₹1,001  │ │ ₹501    │ │ ₹2,001  │   │
│  │ 2 days  │ │ 5 days  │ │ 1 week  │   │
│  └─────────┘ └─────────┘ └─────────┘   │
│                                          │
│         [ View All Donors ]              │
│                                          │
└─────────────────────────────────────────┘
```

**Specifications:**
- Grid layout: 3 columns (desktop), 2 (tablet), 1 (mobile)
- Card per donor: Avatar icon, name, amount, time
- Sort: Most recent first
- Pagination or "load more"
- Anonymous donors shown as "Well-wisher"

---

### 6. Gallery Section

```
┌─────────────────────────────────────────┐
│          Construction Progress           │
├─────────────────────────────────────────┤
│                                          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │
│  │      │ │      │ │      │ │      │   │
│  │ img  │ │ img  │ │ img  │ │ img  │   │
│  │      │ │      │ │      │ │      │   │
│  └──────┘ └──────┘ └──────┘ └──────┘   │
│                                          │
└─────────────────────────────────────────┘
```

**Specifications:**
- Masonry or grid layout
- Lightbox on click
- Lazy loading for images
- Captions with dates
- Admin can add/remove

---

### 7. Updates Timeline

```
┌─────────────────────────────────────────┐
│          Latest Updates                  │
├─────────────────────────────────────────┤
│                                          │
│  ●─── Jan 25, 2026                       │
│  │    Foundation work completed!         │
│  │    [Image thumbnail]                  │
│  │                                       │
│  ●─── Jan 15, 2026                       │
│  │    Bhoomi Puja ceremony held          │
│  │    [Image thumbnail]                  │
│  │                                       │
│  ●─── Jan 5, 2026                        │
│       Campaign launched                  │
│                                          │
└─────────────────────────────────────────┘
```

**Specifications:**
- Vertical timeline layout
- Date markers with icons
- Rich text content
- Optional images
- Chronological order

---

### 8. Social Share Buttons

```
┌─────────────────────────────────────────┐
│  Share this campaign:                    │
│                                          │
│  [WhatsApp] [Facebook] [Twitter] [Copy]  │
│                                          │
└─────────────────────────────────────────┘
```

**Specifications:**
- Horizontal row of icon buttons
- WhatsApp: Primary (green)
- Facebook: Blue
- Twitter/X: Black
- Copy link: Secondary
- Pre-filled share messages

---

### 9. Footer

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  Charanvadi Temple Construction Project                     │
│  Wada, Maharashtra                                          │
│                                                             │
│  Contact: temple@example.com | +91-XXXXX-XXXXX              │
│                                                             │
│  [Privacy Policy] [Terms] [Contact Us]                      │
│                                                             │
│  Made with 🙏 for Charanvadi                                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Page Layouts

### Homepage Layout (Mobile)
```
┌─────────────────┐
│     Header      │
├─────────────────┤
│                 │
│   Hero Image    │
│                 │
├─────────────────┤
│  Progress Bar   │
├─────────────────┤
│                 │
│  Donate Form    │
│                 │
├─────────────────┤
│   Donor Wall    │
├─────────────────┤
│    Gallery      │
├─────────────────┤
│    Updates      │
├─────────────────┤
│     Footer      │
└─────────────────┘
```

### Homepage Layout (Desktop)
```
┌────────────────────────────────────────────────────┐
│                      Header                        │
├────────────────────────────────────────────────────┤
│                                                    │
│                   Hero Section                     │
│              (with progress overlay)               │
│                                                    │
├─────────────────────────┬──────────────────────────┤
│                         │                          │
│     About/Story         │     Donation Form        │
│                         │     (sticky sidebar)     │
│                         │                          │
├─────────────────────────┴──────────────────────────┤
│                    Donor Wall                      │
├────────────────────────────────────────────────────┤
│                     Gallery                        │
├────────────────────────────────────────────────────┤
│                     Updates                        │
├────────────────────────────────────────────────────┤
│                      Footer                        │
└────────────────────────────────────────────────────┘
```

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, stacked |
| Tablet | 640-1024px | 2 columns, adjusted spacing |
| Desktop | > 1024px | Full layout, sidebar form |

---

## Accessibility (WCAG 2.1 AA)

### Requirements
- [ ] Color contrast ratio ≥ 4.5:1 for text
- [ ] Focus indicators visible
- [ ] Form labels associated with inputs
- [ ] Alt text for all images
- [ ] Keyboard navigation support
- [ ] Screen reader compatibility
- [ ] No information conveyed by color alone

### Testing Checklist
- [ ] axe DevTools audit
- [ ] Keyboard-only navigation test
- [ ] VoiceOver/NVDA testing
- [ ] Color blindness simulation

---

## Animation & Motion

### Guidelines
- Subtle, purposeful animations
- Respect `prefers-reduced-motion`
- No auto-playing videos
- Progress bar: 1s ease-out fill
- Button hover: 0.2s scale

### Specific Animations
| Element | Animation | Duration |
|---------|-----------|----------|
| Progress bar | Width grow | 1000ms |
| Buttons | Scale on hover | 200ms |
| Cards | Fade in on scroll | 300ms |
| Modal | Fade + slide up | 200ms |

---

## Success/Error States

### Payment Success
```
┌─────────────────────────────────────────┐
│                                          │
│              ✓ Thank You!                │
│                                          │
│  Your donation of ₹501 was successful.  │
│                                          │
│  A confirmation email has been sent to  │
│  donor@example.com                       │
│                                          │
│  Receipt ID: RZP_12345678                │
│                                          │
│        [ Share Your Contribution ]        │
│        [ Back to Campaign ]               │
│                                          │
└─────────────────────────────────────────┘
```

### Payment Failed
```
┌─────────────────────────────────────────┐
│                                          │
│           ✗ Payment Failed               │
│                                          │
│  Your payment could not be processed.   │
│  Please try again.                       │
│                                          │
│        [ Try Again ]                     │
│        [ Contact Support ]               │
│                                          │
└─────────────────────────────────────────┘
```

---

## Admin Dashboard Design

### Layout
```
┌────────────────────────────────────────────────────┐
│  [Logo]    Dashboard                    [Logout]   │
├──────────┬─────────────────────────────────────────┤
│          │                                         │
│  📊 Stats │   Total Raised: ₹36,000               │
│  💰 Donations │   Goal: ₹50,000                   │
│  🖼️ Gallery │   Donors: 42                        │
│  📝 Updates │                                      │
│  ⚙️ Settings │   [Chart: Donations over time]     │
│          │                                         │
│          ├─────────────────────────────────────────┤
│          │                                         │
│          │   Recent Donations                      │
│          │   ─────────────────                     │
│          │   Ramesh - ₹1,001 - 2 hours ago        │
│          │   Priya - ₹501 - 5 hours ago           │
│          │   ...                                   │
│          │                                         │
└──────────┴─────────────────────────────────────────┘
```

---

*Design specification completed: 2026-01-29*
