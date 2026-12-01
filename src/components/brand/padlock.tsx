import { useId } from "react";
import { CircuitShapes } from "./circuit-traces";
import { BODY_D, KEYHOLE_D, PADLOCK_VIEWBOX, SHACKLE_D } from "./padlock-geometry";

/*
 * The open padlock from the FinForge 2027 logo, drawn in the logo's own coordinate space
 * (1600 × 1193 artboard, lock centred on x = 800). Every brand SVG shares these coordinates, so
 * the padlock, circuit traces and lettering line up without per-piece offsets.
 */

/**
 * How far the shackle drops to close the lock (user units). The right leg's open end sits this
 * far above the body, so lowering the shackle by this much seats it.
 */
export const SHACKLE_TRAVEL = 58;

interface PadlockShapesProps {
  /** "unlock" plays the shackle lifting once on mount (CSS only; skipped under reduced motion). */
  motion?: "unlock" | "none";
}

/** The padlock as SVG shapes, to compose inside a larger brand SVG. */
export function PadlockShapes({ motion = "none" }: PadlockShapesProps) {
  const id = useId();
  const body = `${id}-body`;
  const shackle = `${id}-shackle`;
  const glow = `${id}-glow`;
  const unlock = motion === "unlock";

  return (
    <g>
      <defs>
        <linearGradient
          id={body}
          x1="661"
          y1="340"
          x2="939"
          y2="500"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--lime-300)" />
          <stop offset="0.45" stopColor="var(--lime-400)" />
          <stop offset="1" stopColor="var(--lime-600)" />
        </linearGradient>
        <linearGradient
          id={shackle}
          x1="712"
          y1="190"
          x2="892"
          y2="340"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--lime-300)" />
          <stop offset="1" stopColor="var(--lime-400)" />
        </linearGradient>
        <radialGradient id={glow} cx="800" cy="420" r="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--mint-300)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--mint-300)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft glow that brightens as the lock opens: a static gradient, only its opacity animates. */}
      <circle
        cx="800"
        cy="420"
        r="150"
        fill={`url(#${glow})`}
        className={unlock ? "padlock-glow" : undefined}
        opacity={unlock ? undefined : 0.6}
      />

      {/* Shackle sits behind the body, so its legs vanish into the body when it is lowered. */}
      <path
        d={SHACKLE_D}
        fill="none"
        stroke={`url(#${shackle})`}
        strokeWidth="30"
        className={unlock ? "padlock-shackle" : undefined}
        style={
          unlock
            ? ({ "--shackle-travel": `${String(SHACKLE_TRAVEL)}px` } as React.CSSProperties)
            : undefined
        }
      />

      {/* Body: rounded rectangle with the logo's clipped top-right corner. */}
      <path d={BODY_D} fill={`url(#${body})`} />

      {/* Keyhole cut from Blackish Green. */}
      <path d={KEYHOLE_D} fill="var(--color-decor-keyhole)" />
    </g>
  );
}

type PadlockMarkProps = PadlockShapesProps & {
  className?: string;
  /** Accessible name. Leave empty when the mark sits next to visible "FinForge" text. */
  label?: string;
};

/**
 * The padlock with the logo's left circuit fan wired into it, as one decorative SVG. Used where
 * something on the left (such as the prize figure) should read as feeding into the lock.
 */
export function WiredPadlock({ className }: { className?: string }) {
  return (
    <svg viewBox="-124 160 1084 360" className={className} aria-hidden="true" focusable="false">
      <CircuitShapes motion="pulse" sides="left" reach={420} />
      <PadlockShapes />
    </svg>
  );
}

/** Compact brand mark: the padlock on its own. */
export function PadlockMark({ className, label = "", motion }: PadlockMarkProps) {
  return (
    <svg
      viewBox={PADLOCK_VIEWBOX}
      className={className}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      focusable="false"
    >
      <PadlockShapes motion={motion} />
    </svg>
  );
}
