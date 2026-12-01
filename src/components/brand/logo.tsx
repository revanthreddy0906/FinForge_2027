import { CircuitShapes } from "./circuit-traces";
import { PadlockShapes } from "./padlock";
import { WORDMARK_BOX } from "./wordmark-box";

/*
 * FinForge 2027 logo, rebuilt as SVG from the final artwork (Dec 2026). The padlock and traces
 * are inline (they animate); the outlined lettering is the cached file public/brand/wordmark.svg
 * (see wordmark-svg.ts), so it looks the same before fonts load and stays out of the HTML.
 * Layout is in the logo's 1600-wide coordinates, centred on x = 800.
 */

const WORDMARK_SRC = "/brand/wordmark.svg";
const box = WORDMARK_BOX;

/** The lettering, placed in the logo's coordinates from the cached static file. */
function Wordmark() {
  return (
    <image
      href={WORDMARK_SRC}
      x={box.x}
      y={box.y}
      width={box.width}
      height={box.height}
      aria-hidden="true"
    />
  );
}

interface LogoProps {
  className?: string;
  /** Plays the padlock unlock and circuit reveal once on mount (hero use). */
  animated?: boolean;
}

/**
 * Full stacked lockup: padlock, circuit traces, wordmark and year. The tagline is left out so it
 * can be real, selectable text where a page wants it (see BrandTagline).
 */
export function LogoLockup({ className, animated = false }: LogoProps) {
  return (
    <svg
      viewBox="260 150 1080 710"
      className={className}
      role="img"
      aria-label="FinForge 2027"
      focusable="false"
    >
      <CircuitShapes motion={animated ? "reveal" : "pulse"} />
      <PadlockShapes motion={animated ? "unlock" : "none"} />
      <Wordmark />
    </svg>
  );
}

/** Horizontal logo for the nav and footer: padlock, then the wordmark over a small year. */
export function LogoHorizontal({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-xs ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a tiny static SVG; next/image adds nothing */}
      <img
        src="/brand/padlock.svg"
        alt=""
        width={36}
        height={40}
        className="h-10 w-auto shrink-0"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- a tiny static SVG; next/image adds nothing */}
      <img src={WORDMARK_SRC} alt="FinForge 2027" width={136} height={36} className="h-9 w-auto" />
    </span>
  );
}

/** The logo's tagline as live text, with "future" and "built" picked out in sage. */
export function BrandTagline({ className }: { className?: string }) {
  return (
    <p className={`font-display text-text-primary ${className ?? ""}`}>
      This is where the <span className="text-text-secondary">future</span> of finance gets{" "}
      <span className="text-text-secondary">built</span>
    </p>
  );
}
