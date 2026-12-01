/*
 * Binary rain background from the logo: columns of 0s and 1s drifting down.
 *
 * - Server-rendered from a fixed seed, so server and client markup match (no hydration work).
 * - Absolutely positioned and aria-hidden: no layout shift, invisible to assistive tech.
 * - Each column holds its digits twice and loops with translateY(-50%), so the motion is one
 *   compositor-only transform per column and no JavaScript runs after load.
 * - Phones get half the columns (CSS), reduced motion gets a still field (globals.css).
 */

/** Each copy must be taller than the area it covers (56 lines ≈ 975px at 12px). */
const DIGITS_PER_COPY = 56;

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
  const field = buildColumns(columns, seed);
  return (
    <div aria-hidden="true" className={`binary-rain ${className ?? ""}`}>
      {field.map((c, i) => (
        <span
          key={i}
          className="binary-rain-column"
          style={{
            left: `${c.left.toFixed(2)}%`,
            animationDuration: `${c.duration.toFixed(1)}s`,
            animationDelay: `${c.delay.toFixed(1)}s`,
          }}
        >
          {c.digits}
          {c.digits}
        </span>
      ))}
    </div>
  );
}
