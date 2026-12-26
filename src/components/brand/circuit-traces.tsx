import { useId } from "react";

/*
 * Circuit traces with glowing nodes, as in the logo. Drawn in the logo's coordinates (lock centred
 * on x = 800); the right side mirrors the left. Motion uses transform and opacity only: traces
 * slide in from the lock, and each glowing node's halo (a static gradient) pulses its opacity.
 */

/** Traces on the left of the lock, from the lock edge outwards. `node` is where each one ends. */
export const TRACES = [
  { d: "M651 388H628L599 357H494L483 349", node: { x: 478, y: 348, kind: "ring" } },
  { d: "M651 404H613L587 391H378", node: { x: 371, y: 391, kind: "glow" } },
  { d: "M651 420H587L558 452H315", node: { x: 308, y: 452, kind: "ring" } },
  { d: "M651 436H606L569 475H428", node: { x: 421, y: 475, kind: "glow" } },
] as const;

/** Bounding viewBox of both trace fans, without the lock. */
export const CIRCUIT_VIEWBOX = "290 330 1020 165";

interface CircuitShapesProps {
  /** "reveal" slides the traces out from the lock once, then keeps the nodes pulsing. */
  motion?: "reveal" | "pulse" | "none";
  /** Extra length (user units) added to each trace's straight outer run; nodes move out with it. */
  reach?: number;
}

function Side({
  motion,
  glowId,
  mirror,
  reach = 0,
}: CircuitShapesProps & { glowId: string; mirror: boolean }) {
  const reveal = motion === "reveal";
  const pulse = motion === "reveal" || motion === "pulse";
  return (
    <g transform={mirror ? "matrix(-1 0 0 1 1600 0)" : undefined}>
      {TRACES.map((base, i) => {
        const t = reach
          ? {
              d: `${base.d}H${String(base.node.x - reach + 5)}`,
              node: { ...base.node, x: base.node.x - reach },
            }
          : base;
        return (
          <g
            key={t.d}
            className={reveal ? "circuit-trace" : undefined}
            style={reveal ? ({ "--i": i } as React.CSSProperties) : undefined}
          >
            <path
              d={t.d}
              fill="none"
              stroke="var(--color-decor-circuit)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {t.node.kind === "glow" ? (
              <>
                <circle
                  cx={t.node.x}
                  cy={t.node.y}
                  r="22"
                  fill={`url(#${glowId})`}
                  className={pulse ? "circuit-node-pulse" : undefined}
                  style={
                    pulse ? ({ "--i": i + (mirror ? 2 : 0) } as React.CSSProperties) : undefined
                  }
                />
                <circle cx={t.node.x} cy={t.node.y} r="7" fill="var(--color-decor-node)" />
              </>
            ) : (
              <circle
                cx={t.node.x}
                cy={t.node.y}
                r="7"
                fill="var(--color-bg-deep)"
                stroke="var(--color-decor-circuit)"
                strokeWidth="3"
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Both trace fans as SVG shapes, to compose inside a larger brand SVG. */
export function CircuitShapes({
  motion = "none",
  sides = "both",
  reach = 0,
}: CircuitShapesProps & { sides?: "both" | "left" }) {
  const glowId = `${useId()}-node-glow`;
  return (
    <g>
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="var(--mint-300)" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="var(--mint-300)" stopOpacity="0.3" />
          <stop offset="1" stopColor="var(--mint-300)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Side motion={motion} glowId={glowId} mirror={false} reach={reach} />
      {sides === "both" && <Side motion={motion} glowId={glowId} mirror />}
    </g>
  );
}

type CircuitTracesProps = CircuitShapesProps & { className?: string };

/** Decorative circuit band (for dividers and section headers). Hidden from assistive tech. */
export function CircuitTraces({ className, motion = "pulse" }: CircuitTracesProps) {
  return (
    <svg viewBox={CIRCUIT_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <CircuitShapes motion={motion} />
    </svg>
  );
}
