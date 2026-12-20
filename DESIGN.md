---
version: alpha
name: Patricia Arevalo Portfolio
description: A soft, cute, hireable portfolio for a junior web developer. Rounded shapes and friendly microcopy on a clear, scannable structure.
colors:
  bg: "#F6F3FA"
  surface-white: "#FFFFFF"
  surface-blush: "#F2D1D1"
  surface-petal: "#FFE6E6"
  surface-mist: "#DAEAF1"
  surface-sky: "#C6DCE4"
  surface-lilac: "#EDE5F7"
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
  dark-bg: "#1A1620"
  dark-surface-white: "#262030"
  dark-surface-blush: "#4A2A38"
  dark-surface-petal: "#35232E"
  dark-surface-mist: "#1F2F38"
  dark-surface-sky: "#2A4250"
  dark-surface-lilac: "#30273F"
  dark-ink: "#F4EFF8"
  dark-ink-soft: "#C9BED3"
  dark-accent-rose: "#F4A3BC"
  dark-accent-rose-strong: "#FFC0D2"
  dark-accent-blue: "#8FCBE0"
  dark-border-strong: "#9B8CAE"
  dark-on-accent: "#2B1220"
  dark-danger: "#FF9E9E"
  dark-success: "#80D9A8"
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
  card-lilac:
    backgroundColor: "{colors.surface-lilac}"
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
  blob-blush:
    backgroundColor: "{colors.surface-blush}"
  blob-sky:
    backgroundColor: "{colors.surface-sky}"
  page-dark:
    backgroundColor: "{colors.dark-bg}"
    textColor: "{colors.dark-ink}"
  button-primary-dark:
    backgroundColor: "{colors.dark-accent-rose}"
    textColor: "{colors.dark-on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 12px
  button-primary-hover-dark:
    backgroundColor: "{colors.dark-accent-rose-strong}"
    textColor: "{colors.dark-on-accent}"
  card-white-dark:
    backgroundColor: "{colors.dark-surface-white}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-petal-dark:
    backgroundColor: "{colors.dark-surface-petal}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-mist-dark:
    backgroundColor: "{colors.dark-surface-mist}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-lilac-dark:
    backgroundColor: "{colors.dark-surface-lilac}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.lg}"
    padding: 24px
  badge-blush-dark:
    backgroundColor: "{colors.dark-surface-blush}"
    textColor: "{colors.dark-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px
  badge-tech-dark:
    backgroundColor: "{colors.dark-surface-mist}"
    textColor: "{colors.dark-accent-blue}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px
  badge-status-dark:
    backgroundColor: "{colors.dark-surface-petal}"
    textColor: "{colors.dark-accent-rose}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 4px
  blob-blush-dark:
    backgroundColor: "{colors.dark-surface-blush}"
  blob-sky-dark:
    backgroundColor: "{colors.dark-surface-sky}"
  input-dark:
    backgroundColor: "{colors.dark-surface-white}"
    textColor: "{colors.dark-ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 12px
  field-help-dark:
    backgroundColor: "{colors.dark-bg}"
    textColor: "{colors.dark-ink-soft}"
    typography: "{typography.body-sm}"
  field-error-dark:
    backgroundColor: "{colors.dark-bg}"
    textColor: "{colors.dark-danger}"
    typography: "{typography.body-sm}"
  field-success-dark:
    backgroundColor: "{colors.dark-bg}"
    textColor: "{colors.dark-success}"
    typography: "{typography.body-sm}"
  link-dark:
    backgroundColor: "{colors.dark-bg}"
    textColor: "{colors.dark-accent-rose}"
    typography: "{typography.body-md}"
  link-secondary-dark:
    backgroundColor: "{colors.dark-bg}"
    textColor: "{colors.dark-accent-blue}"
    typography: "{typography.body-md}"
---

## Overview

Soft and cute, but hireable. The cuteness lives in the details: rounded shapes, soft blob decorations, a gentle hover lift and friendly microcopy. The structure stays professional: a clear hierarchy, generous spacing and fast scanning. The audience is recruiters and hiring managers who skim for under a minute, so cuteness never costs readability.

Content is honest. Thesis and practice projects are labelled as such, and nothing is invented. Missing content is a visible `TODO:` placeholder, never a guess.

## Colors

A pale lavender-white page with four pastel surfaces and a deep plum ink. Pastels are **surfaces only**: they never carry text, icons or the only border on an interactive element. Each colour below has a dark counterpart (see Dark mode).

- **bg (#F6F3FA):** page background, a lavender-white tinted toward the plum ink so the pastels sit on it without a beige cast. It replaced the cream `#FFFAF8` on 2026-12-17, because cream is a common AI-template default.
- **surface-white (#FFFFFF):** inputs and clean cards. Added for form fields.
- **surface-petal (#FFE6E6) and surface-mist (#DAEAF1):** the card and section tints. These are the light siblings of blush and sky.
- **surface-lilac (#EDE5F7):** a third card tint, added 2026-12-17 so a row of tinted cards can hold white icon circles without any card matching them. It sits between the plum ink and the lavender page.
- **surface-blush (#F2D1D1) and surface-sky (#C6DCE4):** the client's colours. They read too dark as card backgrounds (user feedback, 2026-12-17), so they are for small surfaces only: badges, blobs and the text selection.
- **ink (#2E2536):** headings and body text. At least 10.29:1 on every surface.
- **ink-soft (#5A4A63):** secondary text and captions. At least 5.69:1 on every surface.
- **primary:** an alias of `accent-rose` for tools that expect a `primary` key. In components, prefer `accent-rose`.
- **accent-rose (#9A3556):** primary buttons (white text, 6.96:1), links and the focus ring. At least 4.89:1 on every surface.
- **accent-rose-strong (#7E2745):** hover and pressed state for rose controls. Added in Phase 1.
- **accent-blue (#2B6479):** secondary accent, tags and links. At least 4.61:1 on every surface. This is tight on blush and sky, so prefer it on the page, petal, mist and white.
- **border-strong (#7E6C86):** input outlines and borders on controls. At least 3.37:1 on every surface.
- **on-accent (#FFFFFF):** text on rose.
- **danger (#A61B1B), success (#1E6B45):** form feedback text. Added in Phase 1 for the contact form's states. At least 5.28:1 and 4.55:1 on every surface. Never rely on colour alone: always pair with an icon and words.

Run `npm run contrast` to re-verify every pairing, in both light and dark. Do not use any hex value outside this file and its generated theme.

### Dark mode

A header toggle switches the whole palette. The first visit follows the system setting, and the choice is saved in `localStorage`. Every colour above has a `dark-` twin in the front matter (`dark-bg`, `dark-ink`, `dark-accent-rose` and so on). `globals.css` maps each base token to its twin under `html[data-theme="dark"]`, so components never name a dark colour.

- **Page and surfaces:** a deep plum-black page (`dark-bg`) with raised cards one step lighter. Petal and mist become dim rose and teal tints.
- **Text:** `dark-ink` is a soft white and `dark-ink-soft` a muted lilac.
- **Accents flip to light:** `dark-accent-rose` is a light pink, so the primary button becomes light pink with dark text (`dark-on-accent`) and links stay readable. The same token is the focus ring.
- **Shadows:** none at all (user feedback, 2026-12-17). Raised surfaces stand out by their lighter fill, hovered cards by their 2px lift and the menu drawer by the dimmed page behind it. The image edge becomes white at 10%.

`npm run contrast` runs the same pairings against the dark twins and fails if a base token has no dark twin or no mapping.

## Typography

Two families, both from Google Fonts through `next/font`.

- **Display: Fredoka.** A rounded, friendly face for headings and the hero. Carried over from v1.
- **Body: Nunito Sans.** Highly readable at small sizes, with soft terminals that match the rounded shapes.

The pairing was confirmed on 2026-12-17.

Body text is at least 16px with a line height of about 1.6. `body-sm` (14px) is for captions and badges only. Below 640px the display and h1 sizes step down (display to 2.5rem, h1 to 2.25rem, h2 to 1.75rem) so headings never overflow a 360px screen.

## Layout

Mobile first, from 360px to 1440px. Content is capped at 72rem (1152px) and centred, with a 16px gutter on small screens and 24px from 768px up. Spacing uses a 4px base scale (`xs` 4px to `4xl` 96px). Sections are separated by `3xl` to `4xl` of vertical space. Grids collapse to one column on phones, two from 768px and three from 1024px.

Minimum hit area is 44px. Buttons and inputs are 48px tall.

## Elevation & Depth

Depth is soft and shallow. Shadows are tinted with `ink` at low opacity, never pure black.

- **Rest:** a faint, wide shadow that separates cards from the page.
- **Lift:** on hover, cards rise 2px with a slightly larger shadow.

Images get a 1px edge in pure black at 10% opacity (`--image-edge`). It is deliberately untinted, because a tinted edge picks up the surface colour and looks like dirt. This is the one colour that lives outside the palette tokens.

Shadows are defined in the theme file as `--shadow-soft` and `--shadow-lift`, built from the `ink` token with `color-mix`, so no hex values appear in components.

## Shapes

Everything is round. Buttons and badges are pills (`full`). Cards use `lg` (24px), inputs use `md` (16px) and large feature panels use `xl` (32px). Decorative blob shapes sit behind the hero and section headings. They are surfaces only, hidden from assistive technology, and never behind text that falls below its contrast ratio. When two blobs pair up, the small one overlaps the big one's edge and never sits fully inside it. Blobs that only fit in the empty space beside a heading are hidden below 1024px (`lg`), where that space does not exist.

## Motion

Subtle and purposeful, 150–300ms, ease-out.

- Hero: a fade and 12px rise on load.
- Scroll reveal: project cards, skill cards and the contact card fade up 12px over 300ms as they enter the viewport, staggered 60ms apart (capped at 5 steps). Anything already on screen at load is never hidden, and nothing is hidden without JavaScript.
- Float: the hero skill stickers bob 6px, 2.4s per cycle, twice, so they stop inside 5 seconds.
- Drift: every moving blob (hero, Projects and About heading pairs, the Projects closing card) drifts without end: a 12s cycle of a few pixels, a 3–4° turn and a 2–3% scale, with paired blobs 6s out of step. They pause while off screen. Decision 2026-12-21 (the user, after outside advice): this knowingly passes WCAG 2.2.2's 5-second limit with no pause control. Reduced motion still stops it, and it is kept slow and small so it never pulls the eye from the text.
- Hero stickers and the "Hello, I'm Pat!" bubble: on hover (mouse and trackpad only) each straightens to 0° and grows to 110% over 200ms, ease-out. The bubble's 👋 also plays the 0.5s wiggle on an inner span, so the intro wave on its outer span doesn't replay when the pointer leaves. All of them are decorative, not links, so the cursor stays the plain arrow.
- Wave: the 👋 in the hero greeting waves twice, 0.6s after load.
- Cards: a 2px hover lift.
- Buttons: a small press (scale to 0.96) on `:active`.
- Mobile menu: the drawer slides in from the right over 300ms with a fading scrim.
- Journey timeline: as it scrolls into view the line draws across (down, on phones) over 800ms, the one motion allowed past 300ms, and the four milestones fade up 220ms apart behind it. The "Now" dot pings three times (4.8s). The About page timeline is vertical and newest first: each milestone fades in, then its line segment draws down to the next (400ms each), so the line ends at the last dot.
- Hobby tiles: lift 4px and tilt 1.5° on hover, alternating left and right, while the icon wiggles once (0.5s).

Under `prefers-reduced-motion: reduce`, all transitions and animations are removed and nothing moves. No scroll hijacking, no parallax, no 3D.

### Cursor

A custom CSS cursor (decision 2026-12-21), not a JavaScript follower, so it never lags the real pointer. `public/cursors/arrow.svg` is an `accent-rose` arrow with a 2px white outline, readable on both themes. `pointer.svg` is a rounded pointing hand in the same rose and white, tilted 14° to the left for a playful look, with its hotspot at the fingertip (8, 3), and marks anything clickable (links, buttons, summaries, labels, selects). It replaced an arrow with a small heart (2026-12-21) because the hand keeps the familiar "this is clickable" meaning. Text fields keep the system I-beam. Mouse and trackpad only, and skipped in forced-colors and high-contrast modes, where people depend on their own cursor. Known trade-off: it replaces an enlarged system cursor set in the operating system, and plain text no longer shows the I-beam. The two SVG files hold the only hex values outside the tokens, because cursor images can't read CSS variables. Keep them equal to `accent-rose` and white.

The focus ring is 2px solid `accent-rose` with a 2px offset, on every interactive element.

## Voice & Content Strategy

Warm, short and plain. One-sentence project summaries. Friendly microcopy in the empty, success and error states, for example "Message sent. Thank you!" and "Oops, this page wandered off." Skip hype and invented numbers. Say what Patricia actually built and what her role was.

## Components

- **Buttons** → `button-primary`, `button-primary-hover`, `button-secondary`, `button-ghost`. Pills, 48px tall, label text. Primary is white on rose. Secondary is white with rose text and a 2px `border-strong` outline, and fills rose with `on-accent` text on hover, like the primary button. Ghost is text-only (ink on the page) for low-emphasis actions such as navigation, and turns petal on hover.
- **Cards** → `card-white`, `card-petal`, `card-mist`, `card-lilac`. 24px radius, soft shadow, 2px lift on hover when the card is a link. Blush and sky are not card tones.
- **Blobs** → `blob-blush`, `blob-sky`. Decorative shapes only.
- **Badges** → `badge-blush`, `badge-mist`, `badge-status`. Pill labels for tech tags and project status. Not interactive.
- **Inputs** → `input`, `field-help`, `field-error`, `field-success`. White fill, 2px `border-strong` outline, a label above, help or error text below. Errors and success use an icon plus text.
- **Links** → `link`. `accent-rose`, underlined, with the standard focus ring.
- **Header and mobile menu.** Below 768px the four nav links move into a side drawer opened by a menu button. The drawer is a native modal `<dialog>` (focus trap, Escape, focus return) with a black 40% scrim. The scrim is the second colour outside the palette, after `--image-edge`, because an ink-based scrim would turn light in dark mode.
- **Logo: code heart** (chosen by Patricia, 2026-12-17). A rose heart inside ink code brackets on a petal tile, drawn in SVG with token classes (`CodeHeart` in `src/components/brand/logo-marks.tsx`). It leads the header and is the favicon (`src/app/icon.svg` and `apple-icon.png`, which carry the petal, ink and rose hex values because asset files cannot read tokens). The other two candidates stay on `/styleguide` for reference.
- **Dark counterparts** → every `-dark` component mirrors its light twin with the `dark-` tokens.
- **Fan art frame:** left out for now (2026-12-17). The component exists in the repo but no page renders it. If it returns, credit the artist next to the image with a link to the source.

## Do's and Don'ts

- Do use tokens only. No hardcoded hex values in components.
- Do pair pastel surfaces with `ink` or `ink-soft` text.
- Do keep a visible focus state and a 44px minimum hit area.
- Don't set text, icons or a lone border in a pastel colour.
- Don't use `accent-blue` text on blush or sky for small text unless it is bold or large. It only just passes there.
- Don't animate layout properties, and don't add motion that ignores `prefers-reduced-motion`.
- Don't add a phone number or a plain-text email address to any page. The CV PDF may carry both.
- Don't use blush or sky as a card background.
