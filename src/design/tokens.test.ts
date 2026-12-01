import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { durationSeconds, easingPoints, tokens } from "./tokens";

// Vitest runs from the repository root.
const css = readFileSync("src/app/globals.css", "utf8");
const [base = "", desktop = ""] = css.split("@media (width >= 48rem)");

/** Value of `--name` in a CSS chunk, or undefined. */
function cssVar(chunk: string, name: string): string | undefined {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // The name comes from the typed token table and is escaped above, so the pattern is safe.
  /* eslint-disable security/detect-non-literal-regexp */
  // nosemgrep: javascript.lang.security.audit.detect-non-literal-regexp.detect-non-literal-regexp
  const pattern = new RegExp(`--${escaped}:\\s*([^;]+);`);
  /* eslint-enable security/detect-non-literal-regexp */
  return pattern.exec(chunk)?.[1]?.trim();
}
const rem = (px: number) => (px === 0 ? "0" : `${String(px / 16)}rem`);
/** Tablet values grow from mobile (at md) to desktop (at xl): clamp(mobile, …, desktop). */
const fluid = (mobile: number, desktop: number) =>
  `clamp(${rem(mobile)}, ${rem(mobile)} + ${String((desktop - mobile) / 16)} * var(--fluid), ${rem(desktop)})`;

function hex(h: string): [number, number, number] {
  return [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
}
function luminance(h: string): number {
  const [r, g, b] = hex(h).map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  ) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m) as [number, number];
  return (x + 0.05) / (y + 0.05);
}
const primitives = new Map<string, string>(Object.entries(tokens.primitives));
const semantics = new Map<string, string>(Object.entries(tokens.color));
const resolve = (semantic: keyof typeof tokens.color) =>
  primitives.get(semantics.get(semantic) ?? "") ?? "#000000";

describe("design tokens: CSS mirrors the Figma variables", () => {
  it("defines every primitive with the same value", () => {
    for (const [name, value] of Object.entries(tokens.primitives)) {
      expect(cssVar(base, name.replace("/", "-")), name).toBe(value);
    }
  });

  it("aliases every semantic color to the same primitive", () => {
    for (const [name, primitive] of Object.entries(tokens.color)) {
      expect(cssVar(base, `color-${name.replace("/", "-")}`), name).toBe(
        `var(--${primitive.replace("/", "-")})`,
      );
    }
  });

  it("matches the type scale at mobile and desktop", () => {
    for (const [name, style] of Object.entries(tokens.type)) {
      expect(cssVar(base, `text-${name}`), name).toBe(rem(style.mobile.size));
      expect(cssVar(base, `text-${name}--line-height`), name).toBe(rem(style.mobile.lineHeight));
      const changes = JSON.stringify(style.mobile) !== JSON.stringify(style.desktop);
      expect(cssVar(desktop, `text-${name}`), name).toBe(
        changes ? fluid(style.mobile.size, style.desktop.size) : undefined,
      );
      if (changes) {
        expect(cssVar(desktop, `text-${name}--line-height`), name).toBe(
          fluid(style.mobile.lineHeight, style.desktop.lineHeight),
        );
      }
    }
  });

  it("matches spacing, radius and motion", () => {
    for (const [name, value] of Object.entries(tokens.spacing)) {
      const mobile = typeof value === "number" ? value : value.mobile;
      expect(cssVar(base, `spacing-${name}`), name).toBe(rem(mobile));
      if (typeof value !== "number") {
        expect(cssVar(desktop, `spacing-${name}`), name).toBe(fluid(value.mobile, value.desktop));
      }
    }
    for (const [name, value] of Object.entries(tokens.radius)) {
      expect(cssVar(base, `radius-${name}`), name).toBe(name === "full" ? "9999px" : rem(value));
    }
    for (const [name, value] of Object.entries(tokens.motion.duration)) {
      expect(cssVar(base, `duration-${name}`), name).toBe(`${String(value)}ms`);
    }
    for (const [name, value] of Object.entries(tokens.motion.easing)) {
      expect(cssVar(base, `ease-${name}`), name).toBe(value);
    }
  });
});

describe("design tokens: WCAG 2.1 AA contrast", () => {
  /** Every text colour meant for the dark surfaces, including the emerald gradient stop. */
  const darkText = [
    "text/display",
    "text/primary",
    "text/secondary",
    "text/muted",
    "text/accent",
    "text/signal",
    "text/success",
    "text/danger",
  ] as const;
  const darkSurfaces = ["bg/deep", "bg/canvas", "bg/surface", "bg/raised"] as const;

  it.each(darkSurfaces)("all text passes 4.5:1 on %s", (bg) => {
    for (const fg of darkText) {
      expect(contrast(resolve(fg), resolve(bg)), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("display, primary and signal text pass on bg/brand (secondary, muted and accent do not, so never use them there)", () => {
    for (const fg of ["text/display", "text/primary", "text/signal"] as const) {
      expect(contrast(resolve(fg), resolve("bg/brand")), fg).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("text on accent and on paper passes 4.5:1", () => {
    for (const bg of ["bg/accent", "bg/accent-hover", "bg/accent-pressed"] as const) {
      expect(contrast(resolve("text/on-accent"), resolve(bg)), bg).toBeGreaterThanOrEqual(4.5);
    }
    for (const fg of ["text/on-paper", "text/link-on-paper", "text/danger-on-paper"] as const) {
      expect(contrast(resolve(fg), resolve("bg/paper")), fg).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("borders, focus ring and the accent button pass 3:1 against the surfaces they sit on", () => {
    for (const bg of darkSurfaces) {
      for (const ui of ["border/strong", "border/focus", "border/danger", "bg/accent"] as const) {
        expect(contrast(resolve(ui), resolve(bg)), `${ui} on ${bg}`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("circuit traces and nodes stay visible (3:1) on the canvas", () => {
    for (const decor of ["decor/circuit", "decor/node", "decor/rupee"] as const) {
      expect(contrast(resolve(decor), resolve("bg/canvas")), decor).toBeGreaterThanOrEqual(3);
    }
  });

  /*
   * Binary rain sits behind body copy. Its brightest digit is decor/circuit at the opacity in
   * globals.css (.binary-rain), composited over the brightest surface it may sit on (bg/raised,
   * the emerald glow); primary and secondary text must still pass on that colour. Muted text
   * does not, so never place text/muted over the rain.
   */
  it("primary and secondary text pass 4.5:1 over the brightest binary-rain digit", () => {
    const opacity = Number.parseFloat(/--rain-opacity:\s*([\d.]+)/.exec(css)?.[1] ?? "1");
    const [fr, fg, fb] = hex(resolve("decor/circuit"));
    const [br, bgc, bb] = hex(resolve("bg/raised"));
    const mix = (f: number, b: number) =>
      Math.round((f * opacity + b * (1 - opacity)) * 255)
        .toString(16)
        .padStart(2, "0");
    const blended = `#${mix(fr, br)}${mix(fg, bgc)}${mix(fb, bb)}`;
    for (const fgToken of ["text/display", "text/primary", "text/secondary"] as const) {
      expect(contrast(resolve(fgToken), blended), fgToken).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("motion helpers", () => {
  it("parses easing tokens into cubic-bezier points", () => {
    expect(easingPoints("out-expo")).toEqual([0.16, 1, 0.3, 1]);
  });
  it("converts durations to seconds", () => {
    expect(durationSeconds("base")).toBe(0.4);
  });
});
