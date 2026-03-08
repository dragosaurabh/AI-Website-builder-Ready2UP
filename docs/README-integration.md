# SiteNest — Header & Hero Integration Guide

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## Component API

### `<Header>`

```tsx
import Header from "@/components/layout/Header";

<Header
  variant="compact"          // "compact" | "story" | "utility"
  onAuditClick={() => {}}    // Opens audit modal
  whatsappNumber="919XXXXXXXXX"  // WhatsApp number (no +)
/>
```

| Variant | Use Case |
| --- | --- |
| `compact` | Default landing page — conversion-focused |
| `story` | Brand-forward with tagline + trust badge + template previews |
| `utility` | Campaign/lead pages — shows phone + "Book a Call" + currency |

### `<Hero>`

```tsx
import Hero from "@/components/landing/Hero";

<Hero
  variant="story"           // "story" | "compact" | "narrative"
  headline="A"              // "A" | "B" | "C"
  onAuditClick={() => {}}   // Opens audit modal
/>
```

| Variant | Layout |
| --- | --- |
| `story` | Split: left text stack + right Lottie/parallax |
| `compact` | Centered headline + inline audit form + template preview card |
| `narrative` | Centered text + 4-step timeline + testimonial carousel |

### `<AuditModal>`

```tsx
import AuditModal from "@/components/ui/AuditModal";

<AuditModal open={isOpen} onClose={() => setOpen(false)} />
```

Features: focus trap, ESC close, click-outside close, accessible.

### `<LottiePlayer>`

```tsx
import LottiePlayer from "@/components/motion/LottiePlayer";

<LottiePlayer
  src="/lottie/hero-scene.json"
  fallbackSrc="/svg/hero-scene-fallback.svg"
  alt="Description"
  lazy={true}                // Intersection observer lazy load
  loop={true}
  autoplay={true}
/>
```

---

## File Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx          ← 3-variant header
│   │   ├── Navbar.old.tsx      ← backup of original
│   │   └── Footer.tsx
│   ├── landing/
│   │   ├── Hero.tsx            ← 3-variant hero
│   │   ├── Hero.old.tsx        ← backup of original
│   │   └── ...other sections
│   ├── motion/
│   │   ├── LottiePlayer.tsx    ← Lazy Lottie with fallback
│   │   ├── ParallaxLayer.tsx
│   │   └── ScrollReveal.tsx
│   └── ui/
│       └── AuditModal.tsx      ← Focus-trapped modal
├── app/
│   ├── globals.css             ← Design tokens + animations
│   ├── layout.tsx              ← JSON-LD + preloads
│   └── page.tsx                ← Landing page composition
public/
├── lottie/
│   ├── hero-scene.json         ← Hero animation loop
│   └── cta-pulse.json          ← CTA micro-animation
└── svg/
    ├── hero-scene-fallback.svg
    └── cta-pulse-fallback.svg
docs/
├── copy-doc.md                 ← All copy variants
├── ab-test-plan.md             ← 3 A/B test plans
└── README-integration.md       ← This file
```

---

## Performance Checklist

- [x] **LCP target:** < 1.5s — hero text is real HTML, Lottie lazy-loads
- [x] **Initial payload:** Lottie hero-scene.json is ~5KB (well under 300KB budget)
- [x] **Font loading:** Google Fonts with `preconnect` + `display=swap`
- [x] **Lottie preload:** `<link rel="preload">` in `layout.tsx` `<head>`
- [x] **SVG fallback:** Auto-displayed if Lottie fails or JS is blocked
- [x] **Intersection observer:** Lottie loads only when scrolled into view
- [x] **No heavy video:** Zero video backgrounds
- [x] **CSS-only fallback:** `prefers-reduced-motion` disables all animations
- [ ] **Image optimization:** Replace generated images with WebP + `next/image`
- [ ] **Bundle analysis:** Run `npx next-bundle-analyzer` to verify JS size

---

## Accessibility Checklist

- [x] **Skip-to-content link:** Rendered before header, visible on focus
- [x] **ARIA labels:** All CTAs have descriptive `aria-label`
- [x] **Focus rings:** Visible on all interactive elements
- [x] **Contrast:** ≥ 4.5:1 for body text, ≥ 3:1 for large text
- [x] **Modal accessibility:** `role="dialog"`, `aria-modal`, focus trap, ESC close
- [x] **Keyboard navigation:** Full tab order through header, hero, modal
- [x] **Reduced motion:** `prefers-reduced-motion` respected via CSS
- [x] **Lottie alt text:** `role="img"` + `aria-label` on Lottie container
- [x] **H1 is text:** Never rendered as image
- [x] **JSON-LD:** LocalBusiness structured data in `<head>`
- [x] **`<noscript>` fallback:** SVG shown when JavaScript is disabled

---

## Switching Variants

To A/B test or switch active variants, modify `page.tsx`:

```tsx
// Story Arc hero with Headline A (default)
<Header variant="compact" onAuditClick={() => setAuditOpen(true)} />
<Hero variant="story" headline="A" onAuditClick={() => setAuditOpen(true)} />

// Compact Conversion hero
<Header variant="compact" onAuditClick={() => setAuditOpen(true)} />
<Hero variant="compact" onAuditClick={() => setAuditOpen(true)} />

// Narrative + Social Proof hero with Story header
<Header variant="story" onAuditClick={() => setAuditOpen(true)} />
<Hero variant="narrative" headline="B" onAuditClick={() => setAuditOpen(true)} />
```

---

## Dependencies Added

| Package | Version | Purpose | Size |
| --- | --- | --- | --- |
| `lottie-web` | latest | Lottie animation renderer | ~25KB gzipped |
