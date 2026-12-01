import { event } from "@/config/event";
import { formatINR } from "@/lib/format-inr";
import { NodeDot } from "../brand/node-dot";
import { PadlockMark } from "../brand/padlock";
import { CountUp } from "../motion/count-up";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";

/**
 * Prize vault: the pool figure in the lock's own lime gradient, wired by one circuit trace into
 * the open padlock from the logo. Nothing overlaps or is clipped; on phones the lock sits above
 * the figure and the trace is dropped.
 */
export function Prizes() {
  return (
    <Section id="prizes" labelledBy="prizes-title" tone="surface">
      <SectionHeader id="prizes-title" index="04" eyebrow="Prizes" title="Worth building for" />
      <div
        className="pcb-dots relative overflow-hidden rounded-md border border-border-strong bg-bg-deep p-lg sm:p-xl md:p-2xl xl:p-3xl"
        data-reveal
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-bg-accent" />
        <div className="grid items-center gap-x-lg gap-y-lg lg:grid-cols-[auto_minmax(3rem,1fr)_auto]">
          <PadlockMark className="prize-lock h-20 w-auto justify-self-start sm:h-24 lg:col-start-3 lg:row-start-2 lg:h-36" />

          <p className="text-eyebrow text-text-signal uppercase lg:col-start-1 lg:row-start-1">
            Total prize pool
          </p>
          <p className="font-display text-numeral tabular-nums max-[22rem]:text-[2.5rem] lg:col-start-1 lg:row-start-2">
            <CountUp value={event.prizePool} textClassName="prize-figure" />
          </p>

          {/* The trace from the figure into the lock: ring node, line, then a lit node at the lock. */}
          <span
            aria-hidden="true"
            className="hidden items-center lg:col-start-2 lg:row-start-2 lg:flex"
          >
            <NodeDot kind="ring" />
            <span className="h-0.5 flex-1 bg-decor-circuit/70" />
            <NodeDot className="circuit-node-pulse" />
          </span>

          {event.prizeBreakdown ? (
            <ul className="flex flex-col gap-xs text-body text-text-secondary lg:col-span-2 lg:row-start-3">
              {event.prizeBreakdown.map((p) => (
                <li key={p.label}>
                  {p.label}: {formatINR(p.amount)}
                </li>
              ))}
            </ul>
          ) : (
            // TODO: prize breakdown by position and track.
            <div className="flex flex-col gap-sm border-t border-border-subtle pt-lg text-body text-text-secondary lg:col-span-3 lg:row-start-3 [&>p]:max-w-[36rem]">
              <p>Plus {event.prizeExtras}. The split by position is announced soon.</p>
              <p>With only {String(event.teamCount)} teams competing, every seat counts.</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
