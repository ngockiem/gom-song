---
name: "Lớp Gió — Craft Pottery Studio"
description: "Warm, tactile editorial design system pairing deep cobalt-indigo pottery glaze tones with sun-washed sandy paper surfaces and organic brushwork."
---

## Overview

**Lớp Gió** is an independent pottery experience studio in Đà Nẵng. The design system conveys a calm, sunlit, tactile craft atmosphere—like handmade stoneware glazed in cobalt blue resting on warm raw clay and linen paper. Organic brush-stroke dividers, expressive handwritten display accents, and generous breathing room invite weekend visitors to slow down, get their hands in clay, and book a workshop without visual friction.

## Colors

A restrained five-color **Organic Artisan Editorial** palette:
- **Warm Cream (`#F4E7D6`):** Primary paper-textured ground across the page.
- **Deep Navy Blue (`#293F78`):** Primary brand ink, hand-painted brush wave bands, monoline icons, and primary CTAs.
- **Muted Mustard Ochre (`#C99B45`):** Hand-painted brush underlines, rays, and organic edge accents.
- **Earthy Beige (`#D7C1A5`):** Subtle secondary surface and warm tonal depth.
- **Charcoal (`#292B30`):** Body copy and metadata ink.

```yaml
colors:
  primary: "#293F78"
  on-primary: "#F4E7D6"
  primary-container: "#293F78"
  on-primary-container: "#F4E7D6"
  secondary: "#C99B45"
  on-secondary: "#292B30"
  secondary-container: "#C99B45"
  on-secondary-container: "#292B30"
  tertiary: "#5B4000"
  on-tertiary: "#F4E7D6"
  tertiary-container: "#D7C1A5"
  on-tertiary-container: "#292B30"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#F4E7D6"
  on-background: "#292B30"
  surface: "#F4E7D6"
  surface-dim: "#D7C1A5"
  surface-bright: "#F4E7D6"
  surface-container-lowest: "#F7EDE0"
  surface-container-low: "#EFE0CC"
  surface-container: "#E6D4BC"
  surface-container-high: "#D7C1A5"
  surface-container-highest: "#CBB293"
  on-surface: "#292B30"
  surface-variant: "#D7C1A5"
  on-surface-variant: "#494B52"
  outline: "#8C7B65"
  outline-variant: "#CBB293"
  inverse-surface: "#292B30"
  inverse-on-surface: "#F4E7D6"
  inverse-primary: "#AEC7FA"
```

## Typography

A three-family pairing tuned for Vietnamese diacritics and artisan editorial warmth:
- **Mali** (`display`) is an expressive, slender handwritten brush-script with full Vietnamese diacritics for the hero headline, "Cách tham gia" banner, and studio wordmark.
- **Nunito** (`headline`) is a friendly rounded sans-serif for bold, approachable section and card headings.
- **Be Vietnam Pro** (`body`, `label`) ensures crisp Vietnamese readability for body copy, quotes, and metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Mali"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 66px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Mali"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Mali"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Mali"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop-first **Fixed-Max-Width Grid** (`max-w-7xl` / `1240px` centered container) with generous horizontal breathing room and full-bleed photographic or brushstroke bands. Built on a strict 4px/8px spacing rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 40px
```

## Elevation & Depth

Tonal layering over heavy drop shadows. Cards sit on `surface-container-low` (`#FAF3E7`) against a `surface` (`#FFF8EF`) or `surface-container` (`#F4EDE1`) ground, with subtle `outline-variant` hairline borders or soft warm-tinted ambient shadows (`0 8px 24px -8px rgba(30, 27, 20, 0.08)`). Over photography, use subtle warm-cream radial or linear scrims so dark cobalt typography remains crisp and legible.

## Shapes

Soft, approachable, ceramic-inspired radii—rounded rectangular cards (`16px`), photographic thumbnails (`12px`), and full pill buttons (`9999px`) that echo hand-thrown rims.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Gentle, unhurried transitions that feel natural and tactile. Interactive buttons and cards respond within `150ms` using `ease-out` on `transform`, `opacity`, and `color`. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, inviting, unpretentious, and grounded in craft ("Tự tay nặn gốm", "Thư giãn cuối tuần", "Trải nghiệm lò nung thật").
- **Capitalisation:** Sentence case in Vietnamese for headings, buttons, and labels.
- **Action labels:** Clear verb phrases (`Đặt lớp`, `Đặt lớp ngay`, `Xem tất cả lớp học`).
- **Consistency:** All copy is in natural Vietnamese matching the Lớp Gió studio in Đà Nẵng.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
