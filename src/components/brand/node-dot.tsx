/*
 * A circuit node as a small inline marker: the glowing dot (mint, with a static halo) or the
 * hollow ring from the logo's traces. Decorative only.
 */

type NodeKind = "glow" | "ring" | "solid";

const kinds = new Map<NodeKind, string>([
  ["glow", "bg-decor-node node-halo"],
  ["ring", "border-2 border-decor-circuit bg-bg-deep"],
  ["solid", "bg-decor-circuit"],
]);

export function NodeDot({
  kind = "glow",
  className = "",
}: {
  kind?: NodeKind;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2 shrink-0 rounded-full ${kinds.get(kind) ?? ""} ${className}`}
    />
  );
}
