# Landing Page Design Specification

| | |
|---|---|
| **Project** | CUSAT Union Website |
| **Document** | Landing page design specification |
| **Status** | Draft |
| **Version** | 0.1.0 |
| **Last updated** | 2026-12-19 |
| **Owner** | Project developer |
| **Reviewers** | Union committee |
| **Design reference** | [`docs/reference/landing-reference.png`](../reference/landing-reference.png) |
| **Related** | Sprint 1 milestone ("Sprint 1 - Landing page"), issues labelled `tier-1` |

![Landing page design reference](../reference/landing-reference.png)

## Contents

1. [Purpose and scope](#1-purpose-and-scope)
2. [Design principles](#2-design-principles)
3. [Colour system](#3-colour-system)
4. [Typography](#4-typography)
5. [Layout and spacing](#5-layout-and-spacing)
6. [Components](#6-components)
7. [Page structure](#7-page-structure)
8. [Imagery and icons](#8-imagery-and-icons)
9. [Motion](#9-motion)
10. [Responsive behaviour](#10-responsive-behaviour)
11. [Accessibility](#11-accessibility)
12. [Information architecture](#12-information-architecture)
13. [Implementation reference](#13-implementation-reference)
14. [Open items](#14-open-items)
15. [Acceptance criteria](#15-acceptance-criteria)
16. [Change log](#16-change-log)

---

## 1. Purpose and scope

This document defines the visual design of the landing page: colours, typography, spacing, components, imagery, motion and responsive behaviour. It is the reference for implementation and for design review with the union committee.

**In scope:** the landing page (`/`) and the shared elements it introduces (navigation, footer, buttons, cards).
**Out of scope:** page content, backend features (login, requests, blood bank, scribe cell) and the inner pages, which reuse these tokens and components and get their own specifications.

### 1.1 Conventions used in this document

- **Given** values come from the design notes supplied with the reference.
- **Estimated** values were read by eye from the reference image and must be verified against the official logo and brand assets (see [open item D-03](#14-open-items)).
- Font choices are the closest available matches to the typefaces in the reference.
- Requirement words: **must** is mandatory, **should** is recommended, **may** is optional.

---

## 2. Design principles

1. **Red and white.** One brand red with its tints; no second brand colour.
2. **Friendly but official.** Rounded shapes and warm colour, with clear structure and plain language.
3. **Photo first.** The union group photograph is the focal point and receives the largest area.
4. **One scroll, everything useful.** Statistics, services, updates and a call to join appear on the landing page.
5. **Purposeful motion.** Animation guides attention and never blocks reading.
6. **Bilingual by design.** Malayalam and English both render as deliberate design, never as fallback text.

---

## 3. Colour system

### 3.1 Palette

| Token | Hex | Source | Use |
|---|---|---|---|
| `--red-600` | `#B51226` | Given | Primary buttons, logo, headlines, active navigation, links, icons |
| `--red-500` | `#E63946` | Given | Hover states, large decorative shapes, focus ring |
| `--red-800` | `#9B0F1F` | Estimated | Footer background |
| `--red-900` | `#7A0A17` | Estimated | Footer bottom bar |
| `--red-100` | `#FBE4E7` | Estimated | Service tiles, date badges |
| `--red-50` | `#FDF0F2` | Estimated | Hero fade, soft backgrounds |
| `--bg` | `#FFFAFA` | Given | Page background |
| `--surface` | `#FFFFFF` | Estimated | Cards |
| `--ink-900` | `#1E1A1B` | Estimated | Headings and strong text |
| `--ink-600` | `#5F5659` | Estimated | Body and secondary text |
| `--border` | `#F0D9DC` | Estimated | Card outlines and dividers |

### 3.2 Usage rules

- There **must** be at most one filled primary button per section.
- `--red-500` (`#E63946`) **must not** be used for body-size text, or as the background behind white body-size text. Its contrast against white is approximately 4.2:1, below the 4.5:1 WCAG AA minimum. Use it only for large shapes, borders, hover tints and icons.
- `--red-600` (`#B51226`) is the colour for red text and for buttons with white text (approximately 6.8:1 in both directions).
- Text placed on the red-tinted photo overlay **must** be white.

> [!NOTE]
> Contrast ratios were calculated manually from the hex values. Re-verify with a contrast checker once the palette is final (open item D-03).

### 3.3 Shadows and radius

| Token | Value | Use |
|---|---|---|
| `--shadow-card` | `0 6px 24px rgba(181, 18, 38, 0.08)` | Stat cards, updates card |
| `--shadow-lift` | `0 12px 32px rgba(181, 18, 38, 0.16)` | Hover on tiles and cards |
| `--radius-card` | `16px` | Cards, tiles, banner |
| `--radius-badge` | `12px` | Date badges, icon chips |
| `--radius-pill` | `999px` | All buttons |

---

## 4. Typography

### 4.1 Font families

| Role | Family | Weights | Notes |
|---|---|---|---|
| UI and body | Plus Jakarta Sans | 400, 500, 600, 700, 800 | Given in the design notes |
| Malayalam | Noto Sans Malayalam | 500, 700, 800 | Given in the design notes; Malayalam subset only |
| Script taglines | Yellowtail | 400 | Closest free match to the brush script in the reference |
| Section headings | Playfair Display | 700 | Serif used for section headings in the reference; optional (see D-06) |

The page loads at most four families. Fonts are self-hosted at build time through `next/font`.

### 4.2 Type scale

| Element | Family | Weight | Desktop | Mobile | Colour |
|---|---|---|---|---|---|
| Hero headline (Malayalam) | Noto Sans Malayalam | 800 | `clamp(2.75rem, 6vw, 4.5rem)` | 2.5rem | `--red-600` |
| Hero script tagline | Yellowtail | 400 | `clamp(1.75rem, 3.2vw, 2.5rem)` | 1.75rem | `--red-600` |
| Hero supporting line | Plus Jakarta Sans | 500 | 1.25rem | 1.125rem | `--ink-600` |
| Section eyebrow | Plus Jakarta Sans | 700, uppercase, 0.08em tracking | 0.8125rem | 0.75rem | `--red-600` |
| Section heading | Playfair Display | 700 | `clamp(1.75rem, 3vw, 2.25rem)` | 1.75rem | `--ink-900` |
| Section subtitle | Plus Jakarta Sans | 400 | 1.0625rem | 1rem | `--ink-600` |
| Stat number | Plus Jakarta Sans | 800 | 2.25rem | 1.75rem | `--ink-900` |
| Stat label | Plus Jakarta Sans | 600 | 1.0625rem | 1rem | `--ink-900` |
| Stat caption | Plus Jakarta Sans | 400 | 0.875rem | 0.8125rem | `--ink-600` |
| Navigation links | Plus Jakarta Sans | 500 | 0.9375rem | 1.0625rem | `--ink-900`; active `--red-600` |
| Buttons | Plus Jakarta Sans | 600 | 0.9375rem | 0.9375rem | per variant |
| Update title | Plus Jakarta Sans | 700 | 1.0625rem | 1rem | `--ink-900` |
| Body and captions | Plus Jakarta Sans | 400 | 1rem / 1.6 | 1rem / 1.6 | `--ink-600` |
| Footer tagline | Plus Jakarta Sans italic | 500 | 0.9375rem | 0.9375rem | white at 90% |

### 4.3 Malayalam rules

- Line height for Malayalam headings **must** be between 1.2 and 1.3; lower values clip stacked marks.
- Letter spacing and uppercase transforms **must not** be applied to Malayalam text.
- Malayalam elements **must** carry `lang="ml"`.
- The hero headline **should** use `text-wrap: balance`.
- Rendering **must** be verified on a mid-range Android device before release.

---

## 5. Layout and spacing

| Item | Value |
|---|---|
| Maximum content width | 1200 px, centred; 32 px side padding (16 px on mobile) |
| Spacing scale | 4, 8, 12, 16, 24, 32, 48, 64, 96 px |
| Space between sections | 64 px desktop, 48 px mobile |
| Navigation height | 80 px desktop, 64 px mobile |
| Statistics grid | 4 columns, 16 px gap |
| Service tiles grid | 6 columns, 16 px gap |
| Updates and banner row | 2 equal columns, 24 px gap |

Breakpoints: `640px`, `1024px`, `1280px`.

---

## 6. Components

### 6.1 Navigation bar
- Sticky; light backdrop blur and a 1 px bottom border appear after the page scrolls.
- Left: logo (official SVG). Centre: Home, About, Services (dropdown), Updates, Gallery, Contact. Right: **Student Login** button.
- Active link: `--red-600` text with a 2 px underline offset 8 px.
- Below 1024 px the links collapse into a hamburger menu with a slide-in panel; Student Login stays visible.

### 6.2 Buttons

| Variant | Style | Used for |
|---|---|---|
| Primary | `--red-600` background, white text, pill, padding 12 × 24 px, trailing arrow | Know More, Student Login |
| Outline | Transparent, 1.5 px `--red-600` border, red text, pill | View All Services |
| White | White background, red text, pill | Join Our Initiatives (on the banner) |
| Text link | Red text with arrow, no background | View All (updates) |

States: hover shifts primary to `--red-500` and outline to a tint fill, and the arrow moves 4 px right. Focus shows a 3 px ring in `--red-500` at 40% opacity with a 2 px offset.

### 6.3 Statistic card
White surface, `--radius-card`, `--shadow-card`, 20 px padding. Red filled icon, then number, label and caption. The number counts up once when the section is 40% visible.

### 6.4 Service tile
`--red-100` surface, `--radius-card`, centred 40 px red filled icon above a centred label (weight 600, up to two lines). On hover: lifts 4 px, gains `--shadow-lift`, icon scales to 1.08.

### 6.5 Latest updates card
White card with a short red rule before the heading and a "View All" text link. Each row: date badge (`--red-100`; day at weight 800, 1.5rem; month in small red capitals), bold title, one-line muted preview, `--border` dividers. The entire row is a link.

### 6.6 Call-to-action banner
Same height as the updates card. Campus photo with a red overlay at about 85% opacity, white script headline, short white body text, white pill button.

### 6.7 Footer
`--red-800` background with a wave transition into a `--red-900` bottom bar. Left: white logo and the line "Student Power. Collective Progress." Centre: navigation links in white, separated by a thin vertical divider. Right: social icons in white circles with red glyphs. Bottom bar: copyright and "CUSAT | Cochin University of Science and Technology".

---

## 7. Page structure

| # | Section | Content | Notes |
|---|---|---|---|
| 1 | Navigation | Logo, links, Student Login | Sticky |
| 2 | Hero | Malayalam headline, script tagline, supporting line, Know More button, group photo | Photo fades into the background on the left; red swoosh overlays the top right; wavy white lower edge |
| 3 | Impact dashboard | Four statistic cards | Counters animate once |
| 4 | Quick links | Eyebrow, heading, subtitle, View All Services button, six service tiles | Tiles link to service pages or forms |
| 5 | Updates and banner | Three most recent updates beside the call-to-action banner | Data from `content/updates.json` |
| 6 | Footer | Logo, tagline, links, social icons, copyright | Wave on the bottom bar |

**Hero photo treatment.** WebP at about 1600 px wide, loaded with high priority because it is the largest element on screen. A left-edge fade (`mask-image: linear-gradient(to right, transparent, black 30%)`) blends it into the background. The red swoosh is an inline SVG.

---

## 8. Imagery and icons

- The reference image is a concept visual. The production site **must** use the union's real group photograph, the official logo (SVG) and a real campus photograph, with consent from the people shown.
- Photos: WebP, resized by the image script, `loading="lazy"` except the hero, with descriptive `alt` text.
- Icons: filled style, `--red-600`, 24 px in statistics and 40 px in tiles. The Phosphor Icons *fill* weight matches the reference.

| Location | Icon |
|---|---|
| Interventions | `Megaphone` |
| Requests | `FileText` |
| Grievances solved | `Handshake` |
| Students reached | `UsersThree` |
| Submit Request | `ChatCircleDots` |
| Grievance Portal | `Megaphone` |
| Event Updates | `CalendarDots` |
| Notices | `FileText` |
| Union Committee | `UsersThree` |
| Gallery | `Image` |

---

## 9. Motion

Implemented with Framer Motion. Only `transform` and `opacity` are animated.

| Effect | Element | Specification |
|---|---|---|
| Hero entrance | Headline, tagline, supporting line, button | Fade up 24 px, 0.12 s stagger, 0.6 s, ease-out |
| Tagline underline | Script tagline swoosh | Draws left to right over 0.8 s after the text appears |
| Hero parallax | Group photo | Moves up to 24 px against scroll |
| Counters | Statistic numbers | Count up over 1.5 s at 40% visibility, once |
| Scroll reveal | Cards, tiles, update rows | Fade up 24 px, 0.5 s, 0.08 s stagger, once |
| Hover | Tiles, cards, buttons | Lift 4 px, shadow grows, 0.2 s |
| Navigation underline | Active and hovered link | Slides in from the left over 0.2 s |

Requirements:
- All motion **must** be disabled when `prefers-reduced-motion: reduce` is set; final values are shown immediately.
- No full-page loader.
- Landing page Lighthouse performance score on mobile **must** be 90 or higher.

---

## 10. Responsive behaviour

| Viewport | Behaviour |
|---|---|
| ≥ 1280 px | Layout as in the reference |
| 1024–1279 px | Same layout with reduced padding; headline scales with `clamp` |
| 640–1023 px | Navigation collapses; hero stacks (text above photo); statistics 2 × 2; tiles 3 × 2; updates and banner stacked |
| < 640 px | Statistics 2 × 2 with smaller numbers; tiles 2 × 3; hero photo full width with bottom fade; footer links in two columns |

Interactive targets **must** be at least 44 × 44 px.

---

## 11. Accessibility

Target: WCAG 2.1 level AA.

- Text contrast meets AA, with the `--red-500` restriction in section 3.2.
- Every informative image has alt text; decorative swooshes and waves use `aria-hidden="true"`.
- Full keyboard operation: visible focus ring, skip-to-content link, dropdown navigable with arrow keys and Escape.
- Counters expose their final value to assistive technology from page load.
- Colour is never the only indicator; links keep an arrow or underline.
- Heading order: one `h1` (hero headline), then `h2` for each section.
- Checked with Lighthouse (accessibility score 95 or higher) and axe.

---

## 12. Information architecture

Primary navigation in the reference:

| Menu item | Contents |
|---|---|
| Home | Landing page (this document) |
| About | Union committee, previous unions, clubs |
| Services (dropdown) | Submit Request, Grievance Portal, Blood bank, Scribe cell |
| Updates | Announcements, events, notices, interventions |
| Gallery | Union gallery |
| Contact | Contacts and message form |

Notes for implementation:
- The reference shows a **Latest Updates list** rather than a scrolling announcements ticker; the list is the specified design.
- Public-facing terms are **Requests** and **Grievances**. Use these terms consistently across the site (see D-05).
- Until the real modules exist, Submit Request and Grievance Portal link to the interim forms defined in the sprint plan.
- Magazine and Maps are not in the reference navigation and are placed under About or Updates.

---

## 13. Implementation reference

The snippets below are reference implementations. The source of truth is the code under `src/`.

### 13.1 Fonts (`src/app/layout.tsx`)

```tsx
import { Plus_Jakarta_Sans, Playfair_Display, Noto_Sans_Malayalam, Yellowtail } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-jakarta", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700"], variable: "--font-playfair", display: "swap" });
const malayalam = Noto_Sans_Malayalam({ subsets: ["malayalam"], weight: ["500", "700", "800"], variable: "--font-malayalam", display: "swap" });
const script = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable} ${malayalam.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

### 13.2 Design tokens (`src/app/globals.css`, Tailwind v4)

```css
@import "tailwindcss";

:root {
  --red-600: #B51226;
  --red-500: #E63946;
  --red-800: #9B0F1F;
  --red-900: #7A0A17;
  --red-100: #FBE4E7;
  --red-50: #FDF0F2;
  --bg: #FFFAFA;
  --surface: #FFFFFF;
  --ink-900: #1E1A1B;
  --ink-600: #5F5659;
  --border: #F0D9DC;
  --shadow-card: 0 6px 24px rgba(181, 18, 38, 0.08);
  --shadow-lift: 0 12px 32px rgba(181, 18, 38, 0.16);
}

@theme inline {
  --color-red-600: var(--red-600);
  --color-red-500: var(--red-500);
  --color-red-800: var(--red-800);
  --color-red-900: var(--red-900);
  --color-red-100: var(--red-100);
  --color-red-50: var(--red-50);
  --color-bg: var(--bg);
  --color-ink-900: var(--ink-900);
  --color-ink-600: var(--ink-600);
  --font-sans: var(--font-jakarta), system-ui, sans-serif;
  --font-serif: var(--font-playfair), Georgia, serif;
  --font-ml: var(--font-malayalam), "Noto Sans Malayalam", sans-serif;
  --font-script: var(--font-script), cursive;
}

body { background: var(--bg); color: var(--ink-600); font-family: var(--font-sans); }
:focus-visible { outline: 3px solid rgb(230 57 70 / 0.5); outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

### 13.3 Scroll reveal (`src/components/Reveal.tsx`)

```tsx
"use client";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

### 13.4 Content files

Page content lives outside components so it can be edited without code changes:

| File | Contents |
|---|---|
| `content/stats.json` | Numbers, labels, captions |
| `content/updates.json` | Date, title, preview, link |
| `content/services.json` | Tile label, icon name, link |

---

## 14. Open items

Each item should be tracked as a GitHub issue (suggested label: `union-feedback`) and resolved before the landing page is released.

| ID | Item | Owner | Status |
|---|---|---|---|
| D-01 | Confirm the Malayalam hero headline wording and spelling. The reference text reads approximately "freedom / technology" (സ്വാതന്ത്ര്യ സാങ്കേതികത); the union must confirm it is the intended headline. | Union committee | Open |
| D-02 | Replace the placeholder statistics (248+, 1.2K+, 320+, 5K+) with verified figures, and confirm the labels. | Union committee | Open |
| D-03 | Obtain the official logo as SVG; verify the brand red and re-check all estimated colours and contrast ratios against it. | Developer | Open |
| D-04 | Confirm the social channels for the footer; the third icon in the reference is unidentified. | Union committee | Open |
| D-05 | Agree the public terms (Requests, Grievances, Complaints) and use them consistently. | Union committee | Open |
| D-06 | Decide whether section headings use Playfair Display (as in the reference) or the single sans-serif family. | Developer, union committee | Open |
| D-07 | Supply the real group photograph and campus photograph, with consent. | Content coordinator | Open |
| D-08 | Confirm contact details (phone, email, address) for the footer and Contact page. | Union committee | Open |

---

## 15. Acceptance criteria

The landing page is complete when:

- [ ] Colours, fonts, radii and spacing match this specification
- [ ] The Malayalam headline renders correctly on a mid-range Android device
- [ ] The hero photograph blends into the background and loads quickly
- [ ] Counters, reveals and hover effects work and respect reduced motion
- [ ] The layout is verified at 360, 768, 1024 and 1440 px widths
- [ ] Lighthouse on mobile: performance ≥ 90, accessibility ≥ 95
- [ ] All statistics, updates and links use real content (D-02, D-04, D-07, D-08 closed)
- [ ] The union committee has approved the design at the review checkpoint

---

## 16. Change log

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-12-19 | Initial draft from the design reference |