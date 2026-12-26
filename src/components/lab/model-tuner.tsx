"use client";

import { useState } from "react";
import { outcomeAt, tallyAt, tunerPayments, tunerVerdict, type TunerOutcome } from "@/lib/tuner";
import { BODY_D, SHACKLE_D } from "../brand/padlock-geometry";

const START = 30;

/** Fraud is a filled lock and genuine an outline; stopped is a closed lock and let through is open. */
const looks = new Map<TunerOutcome, { tone: string; filled: boolean; shut: boolean }>([
  ["caught", { tone: "text-text-accent", filled: true, shut: true }],
  ["missed", { tone: "text-text-danger", filled: true, shut: false }],
  ["blocked", { tone: "text-text-display", filled: false, shut: true }],
  ["passed", { tone: "text-border-default", filled: false, shut: false }],
]);

function Lock({ outcome, className }: { outcome: TunerOutcome; className: string }) {
  const look = looks.get(outcome);
  if (!look) return null;
  return (
    <svg
      viewBox="650 180 300 330"
      aria-hidden="true"
      focusable="false"
      className={`transition-colors duration-(--duration-fast) ${look.tone} ${className}`}
      stroke="currentColor"
      fill="none"
    >
      <path
        d={SHACKLE_D}
        strokeWidth="34"
        className="transition-transform duration-(--duration-base) ease-out-expo motion-reduce:transition-none"
        style={{ transform: look.shut ? "translateY(48px)" : "none" }}
      />
      <path d={BODY_D} strokeWidth="24" fill={look.filled ? "currentColor" : "none"} />
    </svg>
  );
}

const key: readonly [TunerOutcome, string, (t: Record<TunerOutcome, number>) => number][] = [
  ["caught", "fraud caught", (t) => t.caught],
  ["missed", "fraud missed", (t) => t.missed],
  ["blocked", "customers blocked", (t) => t.blocked],
  ["passed", "customers paid", (t) => t.passed],
];

/** The trade-off from "What separates strong solutions" on the home page, as something to try. */
export function ModelTuner() {
  const [strictness, setStrictness] = useState(START);
  const tally = tallyAt(strictness);
  const verdict = tunerVerdict(tally);
  return (
    <div
      data-reveal
      className="grid gap-xl rounded-md border border-border-strong bg-bg-deep p-lg sm:p-xl lg:grid-cols-[1fr_1.2fr] lg:gap-3xl lg:p-2xl"
    >
      <div className="flex flex-col gap-lg">
        <div className="flex flex-col gap-sm">
          <h2 id="tuner-title" className="font-display text-heading-2 text-text-display">
            Tune the model
          </h2>
          <p className="text-body text-text-secondary">
            Here are 120 payments, 12 of them fraud. Set how strict the model is and see who gets
            stopped. There&apos;s no perfect setting.
          </p>
        </div>
        <div className="flex flex-col gap-xs">
          <label htmlFor="strictness" className="text-label text-text-primary">
            How strict is your model?
          </label>
          <input
            id="strictness"
            type="range"
            min={0}
            max={100}
            step={1}
            value={strictness}
            aria-valuetext={`${String(strictness)} out of 100: ${String(tally.caught)} of 12 frauds caught, ${String(tally.blocked)} of 108 customers blocked`}
            onChange={(e) => {
              setStrictness(Number(e.target.value));
            }}
            className="h-11 w-full cursor-pointer"
          />
          <div aria-hidden="true" className="flex justify-between text-body-sm text-text-secondary">
            <span>Relaxed</span>
            <span>Strict</span>
          </div>
        </div>
        <p className="min-h-[3.5rem] text-body-lg text-text-primary">{verdict}</p>
      </div>
      <div className="flex flex-col gap-lg">
        <div
          aria-hidden="true"
          data-tuner-grid
          className="grid grid-cols-12 gap-x-xs gap-y-sm sm:grid-cols-[repeat(15,minmax(0,1fr))]"
        >
          {tunerPayments.map((p, i) => (
            <Lock key={i} outcome={outcomeAt(p, strictness)} className="h-auto w-full" />
          ))}
        </div>
        <dl className="grid grid-cols-2 gap-x-lg gap-y-sm sm:grid-cols-4">
          {key.map(([outcome, label, count]) => (
            <div key={outcome} className="flex flex-col gap-2xs">
              <dt className="order-2 text-body-sm text-text-secondary">{label}</dt>
              <dd className="order-1 flex items-center gap-xs font-display text-heading-4 text-text-display tabular-nums">
                <Lock outcome={outcome} className="h-5 w-auto" />
                {count(tally)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-body-sm text-text-muted">Made-up data, for illustration.</p>
      </div>
    </div>
  );
}
