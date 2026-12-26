# Motion spec (home page)

Personality: slow, weighted, precise, like a vault door. Tokens live in the Figma "Motion"
collection and in `--duration-*` / `--ease-*` / `src/design/tokens.ts`. Animate only `transform` and
`opacity`. Every item lists its reduced-motion fallback.

| #   | Moment          | Trigger                      | What moves                                                                                                                                                                                  | Timing                                                                                     | Reduced motion                   |
| --- | --------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------- |
| 1   | Hero reveal     | First paint                  | Badge, eyebrow fade in; "FinForge" mask-wipes up (inner span translateY 100% → 0 inside an overflow-clip line); hairline scaleX 0 → 1 from left; "2027", lede, facts, CTAs fade + rise 24px | `slower` 800ms, `out-expo`, 80ms stagger; text is server-rendered visible, so no LCP delay | Opacity only, 200ms, no stagger  |
| 2   | Logo seal       | Hero reveal, +200ms          | Rings fade in and rotate −12° → 0 one after another; coin scales 0.85 → 1; ₹ drops 8px and settles; diamonds fade in                                                                        | `reveal` 1000ms, `out-expo`; rings staggered 60ms                                          | Static seal, fade only           |
| 3   | Section reveal  | Section 20% in view (once)   | Section header: hairline scaleX 0 → 1, title mask-wipes up, description fades; content children fade + rise 24px                                                                            | `slow` 600ms, `out-expo`, 80ms stagger                                                     | Opacity only                     |
| 4   | Timeline signal | Always, while a phase is lit | A light runs along the trace from the lit phase to the next                                                                                                                                 | 2.4s loop, `in-out`; transform and opacity                                                 | Hidden                           |
| 5   | Prize count-up  | Prize card 40% in view       | ₹0 → ₹3,00,000 with Indian grouping (`formatINR`), tabular figures so width never changes                                                                                                   | `count` 1600ms, `out-quart`                                                                | Final value shown immediately    |
| 6   | Hover / press   | Pointer devices only         | Button: colour shift, arrow translateX 4px; press scale 0.98. Card: translateY −4px, border strengthens. FAQ: plus → minus by rotating the vertical bar 90° and fading it                   | Hover `fast` 200ms `standard`; press `instant` 100ms; FAQ `base` 400ms `in-out`            | Colour change only, no movement  |
| 7   | Mobile menu     | Menu button                  | Bars rotate into an X; panel fades in; links stagger in (opacity + translateY 16px)                                                                                                         | `base` 400ms `in-out`, 80ms stagger                                                        | Instant panel, no stagger        |
| 8   | Timeline stage  | Tap or Enter on a stage      | Stage text fades + rises 24px; plus → minus as in the FAQ. The row's height changes instantly                                                                                               | `base` 400ms `out-expo`                                                                    | Fade only                        |
| 9   | Counter lock    | Page load, then every second | Reels spin and land left to right on the correct time; each new digit then rolls into place and a light runs down the trace                                                                 | Spin 0.9–1.9s `out-quart`; roll `base` 400ms `out-expo`                                    | Digits change in place, no light |

Rules: no motion blocks content (all text is in the HTML at full opacity for no-JS and crawlers; the
JS sets initial states only after hydration and only when in view below the fold). No GSAP: nothing on the home page needs a complex scroll sequence. No layout shift: every animated element keeps its box.

## Implementation (code)

| Moment                   | Where                                                                               | How                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Hero reveal, seal        | `src/components/home/hero.tsx`, `seal.tsx`, keyframes in `globals.css`              | CSS keyframes, `--i` stagger; starts on first paint without waiting for JS |
| Section reveal           | `src/components/motion/reveal.tsx`                                                  | Motion `inView` + `motion/mini` `animate` (WAAPI); only below-fold content |
| Timeline signal          | `.phase-signal` in `globals.css`                                                    | CSS keyframes                                                              |
| Prize count-up           | `src/components/motion/count-up.tsx`                                                | Motion `animate(0, value)`; an invisible final value sizes the box         |
| Hover / press, FAQ, menu | `ui/button.tsx`, `ui/card.tsx`, `ui/faq-item.tsx`, `site-nav.tsx`, keyframes in CSS | CSS transitions and keyframes                                              |

All durations and easings read the `--duration-*` / `--ease-*` tokens (CSS) or `tokens.motion` (JS), so the
reduced-motion overrides in `globals.css` apply everywhere.

## Fraud Lab (`/lab`, `src/app/engagement.css`)

| Moment         | Trigger               | What moves                                                             | Reduced motion          |
| -------------- | --------------------- | ---------------------------------------------------------------------- | ----------------------- |
| Teaser stamp   | Teaser in view (home) | Scale 1.8 to 1 and fade                                                | Stamp in place          |
| Alarm to vault | Page scroll (CSS)     | Three fixed backdrops cross-fade: lasers, circuit traces, sealed vault | Circuit traces only     |
| Padlock closes | Finale in view        | Shackle `translateY`                                                   | Shown closed            |
| Cost counter   | Every second          | Digit strips roll (`translateY`); can be paused                        | Digits change, no roll  |
| Fraud stamp    | Payment flagged       | Scale 1.6 to 1 and fade                                                | Stamp appears           |
| Tuner locks    | Slider moved          | Shackles open and close                                                | Change without moving   |
| Vault dial     | Digit won             | Dial turns to the digit; the door swings open on the fifth             | Changes without turning |
| Badge tilt     | Pointer over badge    | 3D tilt, up to 9 degrees                                               | No tilt                 |
