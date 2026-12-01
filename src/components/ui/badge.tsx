import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "accent" | "success" | "danger";

const tones = new Map<BadgeTone, string>([
  ["neutral", "border-border-strong text-text-secondary"],
  ["accent", "border-bg-accent text-text-accent"],
  ["success", "border-text-success text-text-success"],
  ["danger", "border-border-danger text-text-danger"],
]);

/** Status pill with a circuit-node dot. Accent (open) and success pulse their dot. */
export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  const live = tone === "accent" || tone === "success";
  return (
    <span
      className={`inline-flex items-center gap-xs rounded-full border bg-bg-deep/60 px-sm py-2xs text-eyebrow uppercase ${tones.get(tone) ?? ""}`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full bg-current ${live ? "circuit-node-pulse" : ""}`}
      />
      {children}
    </span>
  );
}
