"use client";

import { useState, type CSSProperties } from "react";
import { event } from "@/config/event";
import { useSecond } from "@/lib/browser/use-second";
import { countdownAt, type CountdownWindow } from "@/lib/countdown";
import { reelDigits } from "@/lib/reel";
import { indiaTime, nextTimedStage } from "@/lib/schedule";
import { NodeDot } from "../brand/node-dot";

/** How long the opening spin takes. The CSS durations of `.reel-spin` end within it. */
const SPIN_SECONDS = 2;

/** Each unit's two reels: how many digits the tens reel and the ones reel carry. */
const units = [
  { name: "days", tens: 10, ones: 10 },
  { name: "hours", tens: 3, ones: 10 },
  { name: "minutes", tens: 6, ones: 10 },
  { name: "seconds", tens: 6, ones: 10 },
] as const;

/** Days, hours, minutes, seconds: one value per entry in `units`. */
type Reading = readonly [number, number, number, number];

const plural = (n: number, unit: string) => `${String(n)} ${unit}${n === 1 ? "" : "s"}`;

/**
 * One reel of the lock. The strip is a single text node; a new digit gets a new strip that starts
 * one step back and rolls into place (or spins through many on the first turn).
 */
function Reel({
  digit,
  size,
  order,
  spinning,
}: {
  digit: number;
  size: number;
  order: number;
  spinning: boolean;
}) {
  const before = spinning ? 12 : 2;
  return (
    <span
      className={`reel-strip ${spinning ? "reel-spin" : "reel-roll"}`}
      style={{ "--before": before, "--i": order } as CSSProperties}
    >
      {reelDigits(digit, size, before).join("\n")}
    </span>
  );
}

/** Four pairs of reels. With no values yet (server HTML) it is the same lock with empty windows. */
function Lock({ values, spinning }: { values: Reading | null; spinning: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="lock relative grid w-full max-w-[38rem] grid-cols-4 gap-xs sm:gap-lg"
    >
      <span className="lock-trace" />
      {/* A new key each second sends one pulse of light down the trace. */}
      {values && !spinning && (
        <span key={values[3]} className="lock-pulse">
          <span className="node-halo block size-1.5 rounded-full bg-decor-node" />
        </span>
      )}
      {units.map(({ name, tens, ones }, i) => {
        const value = values?.at(i);
        return (
          <div
            key={name}
            data-unit={name}
            data-value={value}
            className={`lock-unit relative flex flex-col items-center gap-xs ${name === "seconds" ? "text-text-signal" : "text-text-display"}`}
          >
            <div className="lock-case relative grid w-full grid-cols-2 gap-px rounded-md border border-border-default bg-border-default">
              {[0, 1].map((side) => (
                <span
                  key={side}
                  className={`reel relative block overflow-hidden bg-bg-deep ${side === 0 ? "rounded-l-md" : "rounded-r-md"}`}
                >
                  {value !== undefined && (
                    <Reel
                      key={side === 0 ? Math.floor(value / 10) % 10 : value % 10}
                      digit={side === 0 ? Math.floor(value / 10) % 10 : value % 10}
                      size={side === 0 ? tens : ones}
                      order={i * 2 + side}
                      spinning={spinning}
                    />
                  )}
                </span>
              ))}
            </div>
            <span className="text-body-sm text-text-secondary">{name}</span>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Starts the reels spinning towards the reading two seconds from now, so they click into place
 * exactly on time and the count carries on from there without a jump.
 */
function RunningLock({
  second,
  targetMs,
  endMs,
}: {
  second: number;
  targetMs: number;
  endMs: number;
}) {
  const [settlesAt] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? second : second + SPIN_SECONDS,
  );
  const state = countdownAt(Math.max(second, settlesAt) * 1000, { targetMs, endMs });
  const values: Reading =
    state.phase === "before"
      ? [state.days, state.hours, state.minutes, state.seconds]
      : [0, 0, 0, 0];
  // The settling second still counts as the spin, so the reels aren't swapped as they land.
  return <Lock values={values} spinning={second <= settlesAt} />;
}

/**
 * Live counter to the event, drawn as the combination lock on a vault: the reels spin on arrival,
 * then roll on as time passes. During the event it runs to the next stage with a confirmed time.
 * It ticks from the visitor's own clock, with no network calls. The lock is in the server HTML at
 * its final size, so filling it in never moves the page. Screen readers get one plain sentence in
 * days and hours, not a change every second.
 */
export function Countdown({ targetMs, endMs, until }: CountdownWindow) {
  const second = useSecond();
  const nowMs = second === null ? null : second * 1000;
  const phase = nowMs === null ? "before" : countdownAt(nowMs, { targetMs, endMs }).phase;
  if (phase === "over") return null;

  const live = phase === "live";
  const next = live && nowMs !== null ? nextTimedStage(event.hackathonStages, nowMs) : undefined;
  const runsTo = next ? next.atMs : targetMs;
  const label = next ? `${next.stage.title} at ${indiaTime(next.atMs)}` : until;
  const left = nowMs === null ? null : countdownAt(nowMs, { targetMs: runsTo, endMs });

  return (
    <div className="flex min-h-[8.5rem] flex-col items-center justify-center gap-md md:min-h-[11rem]">
      {live && (
        <p
          className={`flex items-center justify-center gap-md font-display text-text-signal ${next ? "text-heading-3" : "text-heading-1"}`}
        >
          <NodeDot className="circuit-node-pulse" />
          Happening now
        </p>
      )}
      {(!live || next) && (
        <div
          role="timer"
          aria-label={`Time until ${label}`}
          className="flex w-full flex-col items-center gap-md"
        >
          <p aria-hidden="true" className="text-label text-text-secondary">
            {next ? `Next: ${label}` : `Until ${label}`}
          </p>
          {left?.phase === "before" && (
            <p className="sr-only">{`${plural(left.days, "day")} and ${plural(left.hours, "hour")}`}</p>
          )}
          {second === null ? (
            <Lock values={null} spinning={false} />
          ) : (
            <RunningLock key={runsTo} second={second} targetMs={runsTo} endMs={endMs} />
          )}
        </div>
      )}
    </div>
  );
}
