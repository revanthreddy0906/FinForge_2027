import { CIRCUIT_VIEWBOX, CircuitShapes } from "../brand/circuit-traces";
import { LasersArt, RoughFilter } from "../register/heist-doodles";

const RINGS = [150, 210, 280, 360, 450];
const BOLTS = Array.from({ length: 24 }, (_, i) => i * 15);

/**
 * One world, top to bottom: a fixed scene behind the whole Fraud Lab that goes from alarm (coral
 * lasers) through tracing (circuits) to a sealed vault (lime rings) as the visitor scrolls. Only
 * opacity changes, driven by the browser's own scroll timeline: no JavaScript and no taking over
 * the scroll. Without scroll timelines, or with reduced motion, the tracing scene stays put.
 */
export function WorldBackdrop() {
  return (
    <div aria-hidden="true" className="world-backdrop pointer-events-none fixed inset-0 -z-20">
      <RoughFilter />
      <div className="world-alarm absolute inset-0">
        <LasersArt className="size-full" />
      </div>
      <div className="world-trace absolute inset-0">
        <svg
          viewBox={CIRCUIT_VIEWBOX}
          preserveAspectRatio="xMidYMid slice"
          className="size-full"
          focusable="false"
        >
          <CircuitShapes />
        </svg>
      </div>
      <div className="world-sealed absolute inset-0">
        <svg
          viewBox="-500 -500 1000 1000"
          preserveAspectRatio="xMidYMid slice"
          className="size-full"
          fill="none"
          stroke="var(--color-text-accent)"
          focusable="false"
        >
          {RINGS.map((r) => (
            <circle key={r} r={r} strokeWidth="1.5" />
          ))}
          {BOLTS.map((deg) => (
            <path
              key={deg}
              d="M0 -390 V-420"
              strokeWidth="10"
              transform={`rotate(${String(deg)})`}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
