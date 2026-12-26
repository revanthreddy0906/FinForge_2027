# Design system

**Code is the source of truth** (`src/design/tokens.ts` + `src/app/globals.css`). The Figma file
**FinForge 2027 Design System** (https://www.figma.com/design/ieB9dqNMT0Pa3OJ1aTKMKe) still shows
the earlier Secure Ledger palette and Bodoni type; its spacing, radius and motion values still match.

## Direction: Forge (from the final logo, Dec 2026)

Deep forest green canvas with a dark emerald glow, an open lime padlock wired into teal circuit
traces with neon-mint nodes, and binary rain behind. Orbitron for headings, buttons and the
wordmark; Inter for body copy; JetBrains Mono for labels, timers and registration IDs. One dark
theme. Replaces the Secure Ledger look (teal, FinFoundry yellow, Bodoni Moda, guilloché).

### Palette (sampled from the logo artwork)

| Logo colour        | Role in the artwork             | Primitive      | Hex       | Sampled   |
| ------------------ | ------------------------------- | -------------- | --------- | --------- |
| Deep Forest Green  | Main background                 | `forest/950`   | `#012b25` | `#002b24` |
| Dark Emerald Green | Background gradients            | `emerald/800`  | `#0e4d3c` | `#0d4b3c` |
| Teal Green         | Circuit patterns, digital bits  | `teal/400`     | `#5ac0a0` | `#5ac0a0` |
| Neon Mint Green    | Glowing circuit lines and nodes | `mint/300`     | `#5ef5d0` | `#58f3ce` |
| Lime Green         | Lock and ₹                      | `lime/400`     | `#86bf78` | `#85bc78` |
| Sage Green         | Year and accents                | `sage/300`     | `#aed4a6` | `#a7daa2` |
| Pale Peach         | FinForge lettering              | `peach/100`    | `#fee0c6` | `#fee0c6` |
| Warm Cream         | Tagline lettering               | `cream/50`     | `#f9ecd6` | `#fbe6cb` |
| Blackish Green     | Keyhole, darker details         | `blackish/950` | `#011a16` | inferred  |

Lime vs sage and peach vs cream are almost the same colour in the JPEG, so sage was pushed greyer
and cream lighter to keep each pair distinct. The keyhole in the artwork is a see-through cut-out,
so Blackish Green is inferred (darker than the canvas). The lock gradient keeps both ends
(`lime/300` → `lime/600`). `forest/900`, `emerald/700` and `sage/400` are derived in-between steps.

### Semantic roles

- Surfaces: `bg/deep` (blackish) < `bg/canvas` (forest) < `bg/surface` < `bg/raised` (emerald).
- Text: `text/display` (peach) for headings and the wordmark, `text/primary` (cream) for body,
  `text/secondary` / `text/muted` (sage), `text/accent` (lime), `text/signal` (mint) for mono
  details, `text/on-accent` (forest) on lime buttons.
- Lines: `border/frame` (sage hairlines), `border/focus` (neon mint), `border/strong` (sage/400).
- Decor (never text): `decor/circuit` (teal), `decor/node` (mint), `decor/rupee` (lime),
  `decor/keyhole` (blackish).
- The yellow accent is gone: `bg/accent` and `text/accent` are now lime.

### Type

| Token                                 | Font           | Use                              |
| ------------------------------------- | -------------- | -------------------------------- |
| `display-xl` … `heading-3`, `numeral` | Orbitron       | headings, big numbers            |
| `button`                              | Orbitron 600   | buttons (`ui/button.tsx`)        |
| `heading-4`, `body*`, `label`         | Inter          | body copy, form labels           |
| `eyebrow`, `mono`                     | JetBrains Mono | labels, timers, registration IDs |

Orbitron is wide, so the scale is smaller than the Bodoni one (display-xl 40 → 88px). Orbitron has
no ₹ glyph: `--font-display` falls back to the system font for it (Inter's ₹ is in its 84 KB
latin-ext file). `.text-eyebrow` and `.text-mono` set the
mono family themselves (Tailwind `text-*` tokens cannot carry a family).

## Brand components (`src/components/brand`)

| Component        | What it is                                                                |
| ---------------- | ------------------------------------------------------------------------- |
| `LogoLockup`     | Full stacked logo (lock, traces, wordmark, year); `animated` for the hero |
| `LogoHorizontal` | Nav/footer logo (also `Logo` in `ui/logo.tsx`)                            |
| `BrandTagline`   | The tagline as live text                                                  |
| `PadlockMark`    | Compact mark; `motion="unlock"` lifts the shackle once                    |
| `CircuitTraces`  | Decorative trace band with pulsing nodes                                  |
| `BinaryRain`     | Seeded binary-rain background, absolutely positioned                      |

All lettering is outlined paths (`logo-paths.ts`, generated from Orbitron; the ₹ is hand-drawn), so
the logo needs no web font. To keep pages light, the lettering and the nav/footer padlock are served
as cached static files (`public/brand/wordmark.svg`, `public/brand/padlock.svg`, built from the same
source and checked by `wordmark-svg.test.ts`); only the hero's animated padlock and traces are inline.
The binary rain is built in the browser after hydration, so it adds nothing to the HTML. Accessible name: "FinForge 2027". Motion is transform/opacity only; with
reduced motion the lock shows open, traces sit still and the rain stops. Icons: `app/icon.svg`
(favicon), `app/apple-icon.png`, `public/icon-*.png` via `app/manifest.ts`. `/brand` is a
development-only preview sheet (404 in production builds).

## Token naming: Figma ↔ code

| Figma variable        | CSS variable                                                                | Tailwind utility             | JS (`@/design/tokens`)         |
| --------------------- | --------------------------------------------------------------------------- | ---------------------------- | ------------------------------ |
| `color/bg/canvas`     | `--color-bg-canvas`                                                         | `bg-bg-canvas`               | `tokens.color["bg/canvas"]`    |
| `color/text/primary`  | `--color-text-primary`                                                      | `text-text-primary`          | `tokens.color["text/primary"]` |
| `type/heading-1/size` | `--text-heading-1` (+ `--line-height`, `--letter-spacing`, `--font-weight`) | `text-heading-1`             | `tokens.type["heading-1"]`     |
| `spacing/lg`          | `--spacing-lg`                                                              | `p-lg`, `gap-lg`             | `tokens.spacing.lg`            |
| `radius/sm`           | `--radius-sm`                                                               | `rounded-sm`                 | `tokens.radius.sm`             |
| `duration/base`       | `--duration-base`                                                           | `duration-(--duration-base)` | `durationSeconds("base")`      |
| `easing/out-expo`     | `--ease-out-expo`                                                           | `ease-out-expo`              | `easingPoints("out-expo")`     |

- Every Figma variable's WEB code syntax is set to its CSS variable, so Dev Mode shows the code name.
- `src/app/globals.css` holds the CSS. `src/design/tokens.ts` holds the same values for JavaScript.
  `src/design/tokens.test.ts` fails if they drift and re-checks WCAG AA contrast.
- Tailwind's default palette, fonts, type scale, radii and easings are removed, so only tokens
  produce utilities.

### Breakpoints and the Figma Starter plan

The Figma Starter plan allows one mode per collection, so mobile values are separate variables with a
`-mobile` suffix (e.g. `type/heading-1/size-mobile`, `spacing/gutter-mobile`) and text styles come
in `Desktop/*` and `Mobile/*` pairs. Both point at the same CSS variable, which is mobile-first: it
stays mobile below `md` (48rem). From `md` the type scale, gutter and section spacing grow linearly
(`clamp()` driven by `--fluid`) and reach the desktop values at `xl` (80rem), so tablets get sizes in
between instead of the full desktop scale.

Layout breakpoints, used the same way in every section:

| Width                | Devices                       | Layout                                                                    |
| -------------------- | ----------------------------- | ------------------------------------------------------------------------- |
| below `md` (< 768px) | phones                        | one column, mobile menu                                                   |
| `md` (768–1023px)    | iPad portrait                 | still one column for hero and text/side pairs; card grids go to 2 columns |
| `lg` (1024–1279px)   | iPad landscape, small laptops | side-by-side hero, section pairs, prize box and the desktop nav           |
| `xl` (1280px+)       | desktops                      | full desktop sizes, 4-column stats, full seal                             |

Side-by-side layouts start at `lg`, never `md`: at 768–1023px a two-column layout leaves each
column too narrow for display type (the hero used to clip "FinForge" to "Fir" on an iPad).
Reduced-motion values are handled in CSS (`prefers-reduced-motion`): travel
distance 0, durations capped at 200ms, no stagger.

## Contrast rules (WCAG 2.1 AA)

Checked by `src/design/tokens.test.ts`:

- Every `text/*` for dark backgrounds passes 4.5:1 on `bg/deep`, `bg/canvas`, `bg/surface` and
  `bg/raised` (the emerald gradient stop).
- On `bg/brand` only `text/display`, `text/primary` and `text/signal` pass. Never put secondary,
  muted or accent text there.
- `text/on-accent` passes on all three lime button states; paper text passes on `bg/paper`.
- Borders, focus ring and the lime button pass 3:1 on every dark surface; circuit, node and rupee
  decor pass 3:1 on the canvas.
- Display, primary and secondary text pass 4.5:1 over the brightest binary-rain digit at
  `--rain-opacity` (0.12), even over the emerald glow. Never put `text/muted` over the rain.

## Components (Figma)

Logo, Button (Primary/Secondary/Ghost × Default/Hover/Pressed/Focus/Disabled), Badge (4 tones),
Input (Default/Focus/Error/Disabled), Section header (Left/Center), Card (Default/Highlight ×
Default/Hover), Timeline item (Past/Current/Upcoming), FAQ item (Collapsed/Expanded/Focus),
Nav (Desktop, Mobile closed, Mobile open). Each component's description in Figma documents its
states, motion and accessibility notes.

## Figma component ↔ React component

Code Connect needs a Dev or Full seat on an Organization or Enterprise plan; the Figma API refused
the mapping on the current Starter plan (26 Nov 2026). This table is the mapping to register once
the plan allows it (`add_code_connect_map` or `@figma/code-connect` files).

| Figma component | Node  | React component                              | Props ↔ variants                                                 |
| --------------- | ----- | -------------------------------------------- | ---------------------------------------------------------------- |
| Logo            | 4:2   | `Logo` in `src/components/ui/logo.tsx`       | none                                                             |
| Button          | 4:54  | `ButtonLink` / `Button` in `ui/button.tsx`   | `variant` = Primary/Secondary/Ghost; `arrow`                     |
| Badge           | 4:68  | `Badge` in `ui/badge.tsx`                    | `tone` = Neutral/Accent/Success/Danger                           |
| Input           | 4:90  | not built yet (registration form step)       |                                                                  |
| Section header  | 5:16  | `SectionHeader` in `ui/section-header.tsx`   | `align` = Left/Center; `index`, `eyebrow`, `title`               |
| Card            | 5:38  | `Card` in `ui/card.tsx`                      | `highlight` = Highlight variant                                  |
| Timeline item   | 5:64  | `TimelineBoard` in `home/timeline-board.tsx` | Replaced by registration dates and the event schedule (Dec 2026) |
| FAQ item        | 5:87  | `FaqItem` in `ui/faq-item.tsx`               | `defaultOpen` = Expanded                                         |
| Nav             | 5:151 | `SiteNav` in `src/components/site-nav.tsx`   | breakpoint picks Desktop/Mobile; menu state                      |

The logo in Figma is a typographic stand-in (₹ mark + Bodoni wordmark) until the official SVG is
supplied.
