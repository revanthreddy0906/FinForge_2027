/**
 * FinForge 2027 design tokens. Colours come from the final logo (Dec 2026); the old Figma file
 * "FinForge 2027 Design System" still holds the earlier Secure Ledger palette, so code is now the
 * source of truth for colour and type. Values are in px / ms unless noted.
 *
 * globals.css exposes the same tokens as CSS variables (and Tailwind utilities);
 * tokens.test.ts fails if the two drift apart. Use CSS variables for styling and
 * this module only where JavaScript needs a number (Motion transitions, count-up).
 */
export const tokens = {
  /*
   * Primitives sampled from the final FinForge 2027 logo (Dec 2026) and named after the designer's
   * nine-colour sheet. "(derived)" steps are not in the logo; they fill gaps the UI needs.
   */
  primitives: {
    "forest/950": "#012b25", // Deep Forest Green: main background
    "forest/900": "#05362d", // (derived) raised surface between forest and emerald
    "emerald/800": "#0e4d3c", // Dark Emerald Green: background gradients
    "emerald/700": "#17604a", // (derived) brand fill, borders
    "teal/400": "#5ac0a0", // Teal Green: circuit patterns and digital elements
    "mint/300": "#5ef5d0", // Neon Mint Green: glowing circuit lines and nodes
    "lime/300": "#a5ce82", // Lime Green highlight (top of the lock gradient)
    "lime/400": "#86bf78", // Lime Green: lock and rupee symbol
    "lime/600": "#4c9c67", // Lime Green shade (bottom of the lock gradient)
    "sage/300": "#aed4a6", // Sage Green: year typography and accents
    "sage/400": "#93bf98", // (derived) quieter sage for muted text and strong borders
    "peach/100": "#fee0c6", // Pale Peach: FinForge lettering
    "cream/50": "#f9ecd6", // Warm Cream: tagline lettering, body text
    "blackish/950": "#011a16", // Blackish Green: keyhole and darker details (inferred)
    "coral/400": "#ff9b8f",
    "red/700": "#b42318",
  },
  color: {
    "bg/canvas": "forest/950",
    "bg/surface": "forest/900",
    "bg/raised": "emerald/800",
    "bg/brand": "emerald/700",
    "bg/paper": "cream/50",
    "bg/accent": "lime/400",
    "bg/accent-hover": "lime/300",
    "bg/accent-pressed": "lime/600",
    "bg/deep": "blackish/950",
    "text/display": "peach/100",
    "text/primary": "cream/50",
    "text/secondary": "sage/300",
    "text/muted": "sage/400",
    "text/accent": "lime/400",
    "text/signal": "mint/300",
    "text/on-accent": "forest/950",
    "text/on-paper": "blackish/950",
    "text/link-on-paper": "emerald/700",
    "text/success": "mint/300",
    "text/danger": "coral/400",
    "text/danger-on-paper": "red/700",
    "border/subtle": "emerald/800",
    "border/default": "emerald/700",
    "border/strong": "sage/400",
    "border/frame": "sage/300",
    "border/focus": "mint/300",
    "border/danger": "coral/400",
    "decor/circuit": "teal/400",
    "decor/node": "mint/300",
    "decor/rupee": "lime/400",
    "decor/keyhole": "blackish/950",
  },
  type: {
    "display-xl": {
      font: "display",
      weight: 700,
      mobile: {
        size: 40,
        lineHeight: 46,
        trackingPercent: 0,
      },
      desktop: {
        size: 88,
        lineHeight: 96,
        trackingPercent: 0,
      },
    },
    "display-lg": {
      font: "display",
      weight: 700,
      mobile: {
        size: 34,
        lineHeight: 40,
        trackingPercent: 0,
      },
      desktop: {
        size: 64,
        lineHeight: 72,
        trackingPercent: 0,
      },
    },
    "heading-1": {
      font: "display",
      weight: 600,
      mobile: {
        size: 30,
        lineHeight: 36,
        trackingPercent: 0,
      },
      desktop: {
        size: 48,
        lineHeight: 56,
        trackingPercent: 0,
      },
    },
    "heading-2": {
      font: "display",
      weight: 600,
      mobile: {
        size: 24,
        lineHeight: 32,
        trackingPercent: 0,
      },
      desktop: {
        size: 36,
        lineHeight: 44,
        trackingPercent: 0,
      },
    },
    "heading-3": {
      font: "display",
      weight: 600,
      mobile: {
        size: 20,
        lineHeight: 28,
        trackingPercent: 1,
      },
      desktop: {
        size: 26,
        lineHeight: 34,
        trackingPercent: 1,
      },
    },
    "heading-4": {
      font: "body",
      weight: 600,
      mobile: {
        size: 18,
        lineHeight: 26,
        trackingPercent: 0,
      },
      desktop: {
        size: 20,
        lineHeight: 28,
        trackingPercent: 0,
      },
    },
    "body-lg": {
      font: "body",
      weight: 400,
      mobile: {
        size: 18,
        lineHeight: 28,
        trackingPercent: 0,
      },
      desktop: {
        size: 20,
        lineHeight: 32,
        trackingPercent: 0,
      },
    },
    body: {
      font: "body",
      weight: 400,
      mobile: {
        size: 16,
        lineHeight: 26,
        trackingPercent: 0,
      },
      desktop: {
        size: 16,
        lineHeight: 26,
        trackingPercent: 0,
      },
    },
    "body-sm": {
      font: "body",
      weight: 400,
      mobile: {
        size: 14,
        lineHeight: 22,
        trackingPercent: 0,
      },
      desktop: {
        size: 14,
        lineHeight: 22,
        trackingPercent: 0,
      },
    },
    label: {
      font: "body",
      weight: 600,
      mobile: {
        size: 15,
        lineHeight: 20,
        trackingPercent: 0.2,
      },
      desktop: {
        size: 15,
        lineHeight: 20,
        trackingPercent: 0.2,
      },
    },
    eyebrow: {
      font: "mono",
      weight: 500,
      mobile: {
        size: 12,
        lineHeight: 16,
        trackingPercent: 12,
      },
      desktop: {
        size: 12,
        lineHeight: 16,
        trackingPercent: 12,
      },
    },
    button: {
      font: "display",
      weight: 600,
      mobile: {
        size: 14,
        lineHeight: 20,
        trackingPercent: 6,
      },
      desktop: {
        size: 14,
        lineHeight: 20,
        trackingPercent: 6,
      },
    },
    mono: {
      font: "mono",
      weight: 400,
      mobile: {
        size: 14,
        lineHeight: 20,
        trackingPercent: 0,
      },
      desktop: {
        size: 14,
        lineHeight: 20,
        trackingPercent: 0,
      },
    },
    numeral: {
      font: "display",
      weight: 700,
      mobile: {
        size: 40,
        lineHeight: 44,
        trackingPercent: 0,
      },
      desktop: {
        size: 80,
        lineHeight: 84,
        trackingPercent: 0,
      },
    },
  },
  spacing: {
    "0": 0,
    "2xs": 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    "2xl": 48,
    "3xl": 64,
    "4xl": 96,
    "5xl": 128,
    gutter: {
      mobile: 16,
      desktop: 32,
    },
    section: {
      mobile: 72,
      desktop: 128,
    },
  },
  radius: {
    none: 0,
    xs: 2,
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },
  motion: {
    duration: {
      instant: 100,
      fast: 200,
      base: 400,
      slow: 600,
      slower: 800,
      reveal: 1000,
      count: 1600,
    },
    stagger: {
      base: 80,
    },
    distance: {
      reveal: 24,
    },
    easing: {
      "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      "in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      standard: "cubic-bezier(0.2, 0, 0, 1)",
      "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
    },
  },
} as const;

export type ColorToken = keyof typeof tokens.color;
export type TypeToken = keyof typeof tokens.type;
export type DurationToken = keyof typeof tokens.motion.duration;
export type EasingToken = keyof typeof tokens.motion.easing;

const easings = new Map<string, string>(Object.entries(tokens.motion.easing));
const durations = new Map<string, number>(Object.entries(tokens.motion.duration));

/** Cubic-bezier control points for Motion, parsed from the CSS easing strings. */
export function easingPoints(name: EasingToken): [number, number, number, number] {
  const match = /cubic-bezier\(([^)]+)\)/.exec(easings.get(name) ?? "");
  const parts = match?.[1]?.split(",").map((n) => Number.parseFloat(n));
  if (parts?.length !== 4 || parts.some((n) => Number.isNaN(n))) {
    throw new Error(`Easing token "${name}" is not a cubic-bezier()`);
  }
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, parts[3] ?? 0];
}

/** Motion durations are in seconds; tokens are in milliseconds. */
export function durationSeconds(name: DurationToken): number {
  return (durations.get(name) ?? 0) / 1000;
}
