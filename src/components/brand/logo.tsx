import { CircuitShapes } from "./circuit-traces";
import { WORDMARK_LETTERS, WORDMARK_RUPEE, WORDMARK_WIDTH, YEAR, YEAR_WIDTH } from "./logo-paths";
import { PadlockMark, PadlockShapes } from "./padlock";

/*
 * FinForge 2027 logo, rebuilt as SVG from the final artwork (Dec 2026). All lettering is
 * outlined (logo-paths.ts), so it looks the same before fonts load and at any size.
 * Layout is in the logo's 1600-wide coordinates, centred on x = 800.
 */

const WORD = { width: 1040, baseline: 712 } as const;
const WORD_SCALE = WORD.width / WORDMARK_WIDTH;
const WORD_X = 800 - WORD.width / 2;

const YEAR_SIZE = { capHeight: 48, baseline: 838 } as const;
const YEAR_SCALE = YEAR_SIZE.capHeight / 720;
const YEAR_X = 800 - (YEAR_WIDTH * YEAR_SCALE) / 2;
const YEAR_MID = YEAR_SIZE.baseline - YEAR_SIZE.capHeight / 2;

function Wordmark() {
  return (
    <g
      transform={`translate(${String(WORD_X)} ${String(WORD.baseline)}) scale(${String(WORD_SCALE)})`}
    >
      <path d={WORDMARK_LETTERS} fill="var(--color-text-display)" />
      <path d={WORDMARK_RUPEE} fill="var(--color-decor-rupee)" />
    </g>
  );
}

function Year() {
  // Hairlines taper to a point at their outer ends, as in the artwork.
  const y = YEAR_MID;
  return (
    <g fill="var(--color-border-frame)">
      <path d={`M370 ${String(y)}L610 ${String(y - 2)}V${String(y + 2)}Z`} />
      <path d={`M1230 ${String(y)}L990 ${String(y - 2)}V${String(y + 2)}Z`} />
      <path
        d={YEAR}
        transform={`translate(${String(YEAR_X)} ${String(YEAR_SIZE.baseline)}) scale(${String(YEAR_SCALE)})`}
      />
    </g>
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
      <Year />
    </svg>
  );
}

/** Horizontal logo for the nav and footer: padlock, then the wordmark over a small year. */
export function LogoHorizontal({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-xs ${className ?? ""}`}
      role="img"
      aria-label="FinForge 2027"
    >
      <PadlockMark className="h-10 w-auto shrink-0" />
      <svg viewBox="270 576 1060 280" className="h-9 w-auto" aria-hidden="true" focusable="false">
        <Wordmark />
        <Year />
      </svg>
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
