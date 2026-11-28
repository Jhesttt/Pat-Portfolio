---
version: alpha
name: Patricia Arevalo Portfolio
description: A soft, cute, hireable portfolio for a junior web developer. Rounded shapes and friendly microcopy on a clear, scannable structure.
colors:
  bg: "#FFFAF8"
  surface-white: "#FFFFFF"
  surface-blush: "#F2D1D1"
  surface-petal: "#FFE6E6"
  surface-mist: "#DAEAF1"
  surface-sky: "#C6DCE4"
  ink: "#2E2536"
  ink-soft: "#5A4A63"
  primary: "{colors.accent-rose}"
  accent-rose: "#9A3556"
  accent-rose-strong: "#7E2745"
  accent-blue: "#2B6479"
  border-strong: "#7E6C86"
  on-accent: "#FFFFFF"
  danger: "#A61B1B"
  success: "#1E6B45"
typography:
  display:
    fontFamily: Fredoka
    fontSize: 3.5rem
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.01em
  h1:
    fontFamily: Fredoka
    fontSize: 3rem
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  h2:
    fontFamily: Fredoka
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.2
  h3:
    fontFamily: Fredoka
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: Nunito Sans
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Nunito Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Nunito Sans
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Nunito Sans
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.25
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
components:
  button-primary:
    backgroundColor: "{colors.accent-rose}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.accent-rose-strong}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.accent-rose}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px
  button-ghost:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px
  card-white:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-blush:
    backgroundColor: "{colors.surface-blush}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-petal:
    backgroundColor: "{colors.surface-petal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-mist:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-sky:
    backgroundColor: "{colors.surface-sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  badge-blush:
    backgroundColor: "{colors.surface-blush}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px
  badge-mist:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px
  badge-tech:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.accent-blue}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px
  badge-status:
    backgroundColor: "{colors.surface-petal}"
    textColor: "{colors.accent-rose}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px
  input:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 12px
  field-help:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-sm}"
  field-error:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.danger}"
    typography: "{typography.body-sm}"
  field-success:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.success}"
    typography: "{typography.body-sm}"
  link-secondary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.accent-blue}"
    typography: "{typography.body-md}"
  link:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.accent-rose}"
    typography: "{typography.body-md}"
---

## Overview

Soft and cute, but hireable. The cuteness lives in the details: rounded shapes, soft blob decorations, a gentle hover lift and friendly microcopy. The structure stays professional: a clear hierarchy, generous spacing and fast scanning. The audience is recruiters and hiring managers who skim for under a minute, so cuteness never costs readability.

Content is honest. Thesis and practice projects are labelled as such, and nothing is invented. Missing content is a visible `TODO:` placeholder, never a guess.

## Colors

A cream page with four pastel surfaces and a deep plum ink. Pastels are **surfaces only**: they never carry text, icons or the only border on an interactive element.

- **bg (#FFFAF8):** page background (cream). `TODO:` confirm cream vs white.
- **surface-white (#FFFFFF):** inputs and clean cards. Added for form fields.
- **surface-blush (#F2D1D1), surface-petal (#FFE6E6), surface-mist (#DAEAF1), surface-sky (#C6DCE4):** cards and section backgrounds. The client's colours.
- **ink (#2E2536):** headings and body text. At least 10.29:1 on every surface.
- **ink-soft (#5A4A63):** secondary text and captions. At least 5.69:1 on every surface.
- **primary:** an alias of `accent-rose` for tools that expect a `primary` key. In components, prefer `accent-rose`.
- **accent-rose (#9A3556):** primary buttons (white text, 6.96:1), links and the focus ring. At least 4.89:1 on every surface.
- **accent-rose-strong (#7E2745):** hover and pressed state for rose controls. Added in Phase 1.
- **accent-blue (#2B6479):** secondary accent, tags and links. At least 4.61:1 on every surface. This is tight on blush and sky, so prefer it on cream, petal, mist and white.
- **border-strong (#7E6C86):** input outlines and borders on controls. At least 3.37:1 on every surface.
- **on-accent (#FFFFFF):** text on rose.
- **danger (#A61B1B), success (#1E6B45):** form feedback text. Added in Phase 1 for the contact form's states. At least 5.28:1 and 4.55:1 on every surface. Never rely on colour alone: always pair with an icon and words.

Run `npm run contrast` to re-verify every pairing. Do not use any hex value outside this file and its generated theme.

## Typography

Two families, both from Google Fonts through `next/font`.

- **Display: Fredoka.** A rounded, friendly face for headings and the hero. Carried over from v1.
- **Body: Nunito Sans.** Highly readable at small sizes, with soft terminals that match the rounded shapes.

`TODO:` confirm the pairing at the Phase 1 checkpoint. The styleguide renders three pairings (Fredoka + Nunito Sans, Baloo 2 + DM Sans, Quicksand + Lexend) and the build uses the first one.

Body text is at least 16px with a line height of about 1.6. `body-sm` (14px) is for captions and badges only. Below 640px the display and h1 sizes step down (display to 2.5rem, h1 to 2.25rem, h2 to 1.75rem) so headings never overflow a 360px screen.

## Layout

Mobile first, from 360px to 1440px. Content is capped at 72rem (1152px) and centred, with a 16px gutter on small screens and 24px from 768px up. Spacing uses a 4px base scale (`xs` 4px to `4xl` 96px). Sections are separated by `3xl` to `4xl` of vertical space. Grids collapse to one column on phones, two from 768px and three from 1024px.

Minimum hit area is 44px. Buttons and inputs are 48px tall.

## Elevation & Depth

Depth is soft and shallow. Shadows are tinted with `ink` at low opacity, never pure black.

- **Rest:** a faint, wide shadow that separates cards from the cream page.
- **Lift:** on hover, cards rise 2px with a slightly larger shadow.

Images get a 1px edge in pure black at 10% opacity (`--image-edge`). It is deliberately untinted, because a tinted edge picks up the surface colour and looks like dirt. This is the one colour that lives outside the palette tokens.

Shadows are defined in the theme file as `--shadow-soft` and `--shadow-lift`, built from the `ink` token with `color-mix`, so no hex values appear in components.

## Shapes

Everything is round. Buttons and badges are pills (`full`). Cards use `lg` (24px), inputs use `md` (16px) and large feature panels use `xl` (32px). Decorative blob shapes sit behind the hero and section headings. They are surfaces only, hidden from assistive technology, and never behind text that falls below its contrast ratio.

## Motion

Subtle and purposeful, 150–300ms, ease-out.

- Hero: a fade and 12px rise on load.
- Cards: a 2px hover lift.
- Buttons: a small press (scale to 0.96) on `:active`.

Under `prefers-reduced-motion: reduce`, all transitions and animations are removed and nothing moves. No scroll hijacking, no parallax, no 3D.

The focus ring is 2px solid `accent-rose` with a 2px offset, on every interactive element.

## Voice & Content Strategy

Warm, short and plain. One-sentence project summaries. Friendly microcopy in the empty, success and error states, for example "Message sent. Thank you!" and "Oops, this page wandered off." Skip hype and invented numbers. Say what Patricia actually built and what her role was.

Fan art is always credited next to the image, with the artist's name and a link to the source.

## Components

- **Buttons** → `button-primary`, `button-primary-hover`, `button-secondary`, `button-ghost`. Pills, 48px tall, label text. Primary is white on rose. Secondary is white with rose text and a 2px `border-strong` outline. Ghost is text-only (ink on the page) for low-emphasis actions such as navigation, and turns petal on hover.
- **Cards** → `card-white`, `card-blush`, `card-petal`, `card-mist`, `card-sky`. 24px radius, soft shadow, 2px lift on hover when the card is a link.
- **Badges** → `badge-blush`, `badge-mist`, `badge-status`. Pill labels for tech tags and project status. Not interactive.
- **Inputs** → `input`, `field-help`, `field-error`, `field-success`. White fill, 2px `border-strong` outline, a label above, help or error text below. Errors and success use an icon plus text.
- **Links** → `link`. `accent-rose`, underlined, with the standard focus ring.
- **Fan art frame** (layout only). A rounded figure with the image, alt text, and a caption crediting the artist with a source link. Image and credit are placeholders until chosen.

## Do's and Don'ts

- Do use tokens only. No hardcoded hex values in components.
- Do pair pastel surfaces with `ink` or `ink-soft` text.
- Do keep a visible focus state and a 44px minimum hit area.
- Don't set text, icons or a lone border in a pastel colour.
- Don't use `accent-blue` text on blush or sky for small text unless it is bold or large. It only just passes there.
- Don't animate layout properties, and don't add motion that ignores `prefers-reduced-motion`.
- Don't add a phone number or a plain-text email address anywhere.
