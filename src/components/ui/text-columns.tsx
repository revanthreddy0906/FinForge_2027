import type { ReactNode } from "react";

/**
 * Two paragraphs side by side from lg, stacked below it. There is no grid gap: each column starts
 * exactly on the section's left edge or centre line, the same lines the four-box rows use.
 */
export function TextColumns({ large = false, children }: { large?: boolean; children: ReactNode }) {
  return (
    <div
      className={`grid gap-y-md text-text-secondary lg:grid-cols-2 lg:*:pr-xl ${large ? "text-body-lg" : "text-body"}`}
    >
      {children}
    </div>
  );
}
