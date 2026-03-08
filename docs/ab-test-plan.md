# SiteNest — A/B Test Plan

## Overview
Three initial A/B tests focused on the hero section, targeting conversion to audit preview (lead capture) and reducing bounce rate. Each test should run for **minimum 2 weeks** or until **1,000 sessions per variant** to reach statistical significance.

---

## Test 1: Headline A vs B
**Goal:** Determine whether time-focused or team-focused messaging converts better.

| | Variant A (Control) | Variant B (Challenger) |
| --- | --- | --- |
| Headline | "Launch Your Business Website — Done For You, in 48 Hours." | "Your Website Team for ₹999/month — We Build, Host, and Manage." |
| Angle | Speed & simplicity | Ongoing value & team |

**Primary metric:** Conversion to audit preview (lead form submission)
**Secondary metrics:** CTA click rate, scroll depth past hero, bounce rate

**Implementation:**
```tsx
<Hero variant="story" headline={abTest("hero_headline", "A", "B")} />
```

**Hypothesis:** Headline A (time-focused) will outperform for first-time visitors seeking quick solutions. Headline B may perform better for comparison shoppers evaluating ongoing value.

---

## Test 2: Inline Audit Input vs CTA-Only Modal
**Goal:** Determine whether an inline form in the hero captures more leads than a CTA-only approach.

| | Variant A (Control) | Variant B (Challenger) |
| --- | --- | --- |
| Hero | Story hero with "Get Free Audit" button → modal | Compact hero with inline email + URL fields + "Get Preview" |
| UX | 2-step (click → modal → form) | 1-step (form visible immediately) |

**Primary metric:** Lead capture rate (form submissions / visitors)
**Secondary metrics:** Time-to-submit, form abandonment rate, mobile vs desktop conversion

**Implementation:**
```tsx
// Variant A
<Hero variant="story" headline="A" onAuditClick={() => setAuditOpen(true)} />

// Variant B
<Hero variant="compact" onAuditClick={() => {}} />
```

**Hypothesis:** Inline form (Variant B) will increase lead capture by 15-25% by reducing friction, but may reduce quality of leads.

---

## Test 3: Animated Hero (Lottie) vs Static Illustration
**Goal:** Determine whether Lottie animation improves engagement or hurts performance.

| | Variant A (Control) | Variant B (Challenger) |
| --- | --- | --- |
| Hero visual | Lottie animation (hero-scene.json) | Static SVG fallback (hero-scene-fallback.svg) |
| Load impact | ~5KB gzipped Lottie + lottie-web runtime | ~2KB SVG only |

**Primary metric:** Bounce rate and time-on-page
**Secondary metrics:** LCP, scroll-to-pricing rate, CTA click rate

**Implementation:**
```tsx
// In StoryHero, toggle based on AB flag:
{showAnimation ? (
  <LottiePlayer src="/lottie/hero-scene.json" ... />
) : (
  <img src="/svg/hero-scene-fallback.svg" ... />
)}
```

**Hypothesis:** Animated hero (Variant A) will reduce bounce rate by 5-10% through increased visual engagement, but the static version may perform better on slow mobile connections.

---

## Measurement Setup

1. **Analytics:** Set up custom events in Google Analytics 4 or Mixpanel
2. **Events to track:**
   - `hero_cta_click` (primary/secondary + variant)
   - `audit_form_submit` (source: inline/modal + variant)
   - `hero_scroll_past` (scrolled past hero fold)
   - `hero_bounce` (left without interaction)
3. **Segmentation:** Split by device type (mobile/desktop), traffic source, and geography
4. **Statistical significance:** Use 95% confidence level, two-tailed test
