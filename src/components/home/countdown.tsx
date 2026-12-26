"use client";

import { useSyncExternalStore } from "react";
import { countdownAt, type CountdownWindow } from "@/lib/countdown";
import { NodeDot } from "../brand/node-dot";

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => {
    window.clearInterval(id);
  };
}

/** Whole seconds, so React only re-renders when the display changes. */
const currentSecond = () => Math.floor(Date.now() / 1000);
/** The server doesn't know the visitor's clock: the digits stay blank until the page is live. */
const noSecond = () => null;

const pad = (n: number) => String(n).padStart(2, "0");
const plural = (n: number, unit: string) => `${String(n)} ${unit}${n === 1 ? "" : "s"}`;

/**
 * Live counter to the event. It ticks from the visitor's own clock, with no network calls. The
 * cells are in the server HTML at their final size, so filling them in never moves the page.
 * Screen readers get one plain sentence in days and hours, not a change every second.
 */
export function Countdown({ targetMs, endMs, until }: CountdownWindow) {
  const second = useSyncExternalStore(subscribe, currentSecond, noSecond);
  const state = second === null ? null : countdownAt(second * 1000, { targetMs, endMs });

  if (state?.phase === "over") return null;
  if (state?.phase === "live") {
    return (
      <p className="flex min-h-[6.75rem] items-center justify-center gap-sm font-display text-heading-2 text-text-signal md:min-h-[8rem]">
        <NodeDot className="circuit-node-pulse" />
        Happening now
      </p>
    );
  }

  const cells = [
    ["days", state && String(state.days)],
    ["hours", state && pad(state.hours)],
    ["minutes", state && pad(state.minutes)],
    ["seconds", state && pad(state.seconds)],
  ] as const;

  return (
    <div
      role="timer"
      aria-label={`Time until ${until}`}
      className="flex min-h-[6.75rem] flex-col items-center gap-sm md:min-h-[8rem]"
    >
      <p aria-hidden="true" className="text-label text-text-secondary">
        Until {until}
      </p>
      {state && (
        <p className="sr-only">{`${plural(state.days, "day")} and ${plural(state.hours, "hour")}`}</p>
      )}
      <div
        aria-hidden="true"
        className="grid w-full max-w-[30rem] grid-cols-4 divide-x divide-border-default"
      >
        {cells.map(([unit, value]) => (
          <div key={unit} className="flex flex-col items-center gap-2xs">
            <span
              data-unit={unit}
              className="h-[2.75rem] font-mono text-[2.25rem] leading-[2.75rem] font-medium text-text-display tabular-nums md:h-[3.75rem] md:text-[3.25rem] md:leading-[3.75rem]"
            >
              {value}
            </span>
            <span className="text-body-sm text-text-muted">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
