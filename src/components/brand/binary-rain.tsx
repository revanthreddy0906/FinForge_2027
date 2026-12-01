"use client";

import { useMemo, useSyncExternalStore } from "react";

const noSubscribe = () => () => undefined;

/*
 * Binary rain background from the logo: columns of 0s and 1s drifting down.
 *
 * - Built in the browser after hydration, so the columns add nothing to the HTML or the React
 *   payload and never compete with the hero text for first paint. A fixed seed keeps the field
 *   the same on every visit; the container is in the HTML from the start, so nothing shifts.
 * - Absolutely positioned and aria-hidden: no layout shift, invisible to assistive tech.
 * - Each column holds its digits twice and loops with translateY(-50%), so the motion is one
 *   compositor-only transform per column and no JavaScript runs after load.
 * - Phones get half the columns (CSS), reduced motion gets a still field (globals.css).
 * - The digits are drawn by ::before from a data attribute, not as text nodes, so the field is
 *   never picked as the page's Largest Contentful Paint (it would wait on the mono web font).
 */

/** Each copy must be taller than the area it covers (72 digits × 14.4px ≈ 1,040px). */
const DIGITS_PER_COPY = 72;

/** Small deterministic PRNG (mulberry32), so every render produces the same field. */
function prng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Column {
  left: number;
  duration: number;
  delay: number;
  digits: string;
}

function buildColumns(count: number, seed: number): Column[] {
  const rand = prng(seed);
  return Array.from({ length: count }, (_, i) => {
    let digits = "";
    for (let d = 0; d < DIGITS_PER_COPY; d += 1) {
      // Gaps (spaces) break the columns up the way the artwork does.
      const r = rand();
      digits += r < 0.18 ? "\u00a0" : r < 0.59 ? "0" : "1";
    }
    const duration = 26 + rand() * 30;
    return {
      left: ((i + 0.2 + rand() * 0.6) / count) * 100,
      duration,
      delay: -rand() * duration,
      digits,
    };
  });
}

interface BinaryRainProps {
  className?: string;
  /** Number of columns at desktop widths; phones render every other one. */
  columns?: number;
  seed?: number;
}

export function BinaryRain({ className, columns = 28, seed = 2027 }: BinaryRainProps) {
  // false during SSR and hydration, true once mounted: the columns exist only in the browser.
  const mounted = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  const field = useMemo(
    () => (mounted ? buildColumns(columns, seed) : []),
    [mounted, columns, seed],
  );
  return (
    <div aria-hidden="true" className={`binary-rain ${className ?? ""}`}>
      {field.map((c, i) => (
        <span
          key={i}
          className="binary-rain-column"
          data-digits={c.digits + c.digits}
          style={{
            left: `${c.left.toFixed(2)}%`,
            animationDuration: `${c.duration.toFixed(1)}s`,
            animationDelay: `${c.delay.toFixed(1)}s`,
          }}
        />
      ))}
    </div>
  );
}
