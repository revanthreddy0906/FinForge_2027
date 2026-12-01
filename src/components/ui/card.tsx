import type { ReactNode } from "react";
import { NodeDot } from "../brand/node-dot";

interface CardProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
  highlight?: boolean;
}

/**
 * Content card. Cards here are not links, so they get no hover lift: movement on hover would
 * promise a click that does nothing. The highlight variant lights its node and lime edge.
 */
export function Card({ eyebrow, title, children, highlight = false }: CardProps) {
  return (
    <article
      data-reveal
      className={
        "relative flex flex-col gap-md overflow-hidden rounded-md border bg-bg-surface p-xl " +
        (highlight ? "border-border-strong" : "border-border-subtle")
      }
    >
      {highlight && (
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-bg-accent" />
      )}
      <p className="flex items-center gap-sm text-eyebrow uppercase">
        <NodeDot kind={highlight ? "glow" : "ring"} />
        <span className={highlight ? "text-text-signal" : "text-text-muted"}>{eyebrow}</span>
      </p>
      <h3 className="font-display text-heading-3 text-text-display">{title}</h3>
      <div className="text-body text-text-secondary">{children}</div>
    </article>
  );
}
