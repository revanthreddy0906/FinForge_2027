import { NodeDot } from "../brand/node-dot";

/*
 * The circuit that wires the ranks together, like the traces running out of the logo's padlock.
 * Decorative: the order and the headings already say who reports where.
 */

/** A straight run of trace from one rank to the next. */
export function Trunk() {
  return <span aria-hidden="true" className="mx-auto block h-10 w-px bg-decor-circuit" />;
}

/**
 * The trace splitting into one lit node per column. Lay it over a grid with the same number of
 * columns and the same column gap (gap-lg).
 */
export function Branch({ columns }: { columns: number }) {
  return (
    <span
      aria-hidden="true"
      className="mb-sm grid h-10 gap-x-lg"
      style={{ gridTemplateColumns: `repeat(${String(columns)}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: columns }, (_, i) => {
        const first = i === 0;
        const last = i === columns - 1;
        // Half a gap past each inner edge, so neighbouring runs meet.
        const run = first
          ? "left-1/2 -right-3 rounded-tl-md border-l"
          : last
            ? "-left-3 right-1/2 rounded-tr-md border-r"
            : "-inset-x-3";
        return (
          <span key={i} className="relative">
            {columns > 1 && (
              <span className={`absolute inset-y-0 border-t border-decor-circuit ${run}`} />
            )}
            {!(first || last) || columns === 1 ? (
              <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-decor-circuit" />
            ) : null}
            <NodeDot className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" />
          </span>
        );
      })}
    </span>
  );
}
