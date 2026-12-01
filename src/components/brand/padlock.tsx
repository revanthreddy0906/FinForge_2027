import { useId } from "react";

/*
 * The open padlock from the FinForge 2027 logo, drawn in the logo's own coordinate space
 * (1600 × 1193 artboard, lock centred on x = 800). Every brand SVG shares these coordinates, so
 * the padlock, circuit traces and lettering line up without per-piece offsets.
 */

/** Lock-only viewBox with room above the shackle and a little padding around the body. */
export const PADLOCK_VIEWBOX = "640 160 320 360";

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
        d="M712 342V258Q712 203 767 203H837Q892 203 892 258V282"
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
      <path
        d="M689 340H893L939 386V472Q939 500 911 500H689Q661 500 661 472V368Q661 340 689 340Z"
        fill={`url(#${body})`}
      />

      {/* Keyhole cut from Blackish Green. */}
      <path
        d="M798 370A27 27 0 0 1 812 420L824 490H772L784 420A27 27 0 0 1 798 370Z"
        fill="var(--color-decor-keyhole)"
      />
    </g>
  );
}

type PadlockMarkProps = PadlockShapesProps & {
  className?: string;
  /** Accessible name. Leave empty when the mark sits next to visible "FinForge" text. */
  label?: string;
};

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
