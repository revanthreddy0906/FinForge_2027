import type { ReactNode } from "react";
import { NodeDot } from "../brand/node-dot";

interface SectionHeaderProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
}

/**
 * Section header: a mono index wired to the eyebrow by a short circuit trace, then the
 * section's h2 in Orbitron peach.
 */
export function SectionHeader({
  id,
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <header
      data-reveal-group
      className={`flex max-w-[45rem] flex-col gap-md ${centered ? "mx-auto items-center text-center" : ""}`}
    >
      <p className="flex items-center gap-sm text-eyebrow uppercase" data-reveal>
        <span className="text-text-signal">{index}</span>
        <span aria-hidden="true" className="reveal-rule flex origin-left items-center">
          <span className="h-px w-8 bg-decor-circuit" />
          <NodeDot className="-ml-px" />
        </span>
        <span className="text-text-accent">{eyebrow}</span>
      </p>
      <h2
        id={id}
        className="font-display text-heading-1 text-balance text-text-display"
        data-reveal
      >
        {title}
      </h2>
      {description && (
        <p className="text-body-lg text-text-secondary" data-reveal>
          {description}
        </p>
      )}
    </header>
  );
}
