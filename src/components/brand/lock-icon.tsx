import { BODY_D, KEYHOLE_D, SHACKLE_D } from "./padlock-geometry";

/**
 * Small padlock glyph for buttons, drawn in currentColor from the logo's padlock outlines. Inside a
 * `group` (such as a ButtonLink), the shackle lifts open on hover and focus; transform only, and
 * still under reduced motion.
 */
export function LockIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="650 180 300 330"
      aria-hidden="true"
      focusable="false"
      className={`h-[1.1em] w-auto shrink-0 ${className}`}
    >
      <path
        d={SHACKLE_D}
        fill="none"
        stroke="currentColor"
        strokeWidth="34"
        className="translate-y-[48px] transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
      />
      <path d={BODY_D} fill="currentColor" />
      <path d={KEYHOLE_D} className="fill-bg-accent" />
    </svg>
  );
}
