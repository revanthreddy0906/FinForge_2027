"use client";

import { useEffect, useState } from "react";
import { formatINR } from "@/lib/format-inr";
import { fraudCost, roundedRate } from "@/lib/fraud-meter";

const DIGITS = "0123456789";

/** One wheel of the meter: a strip of 0 to 9 that rolls to its digit (transform only). */
function Wheel({ digit }: { digit: number }) {
  return (
    <span className="inline-block h-[1.2em] w-[0.86em] overflow-hidden text-center">
      <span
        className="meter-wheel block"
        style={{ transform: `translateY(${String(digit * -10)}%)` }}
      >
        {Array.from(DIGITS, (d) => (
          <span key={d} className="block h-[1.2em]">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * What reported digital payment fraud costs India while the visitor reads, from 2025's average. It
 * runs on the visitor's own clock with no network calls. Screen readers get the rate as one plain
 * sentence instead of a number that changes every second, and the meter can be paused.
 */
export function FraudMeter({ className = "" }: { className?: string }) {
  const [rupees, setRupees] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    // performance.now() counts from when the page was opened, so nothing needs storing.
    const id = window.setInterval(() => {
      setRupees(fraudCost(performance.now()));
    }, 1000);
    return () => {
      window.clearInterval(id);
    };
  }, [paused]);

  const characters = Array.from(formatINR(rupees));
  return (
    <div className={`flex flex-col gap-sm ${className}`}>
      <p className="text-body-lg text-text-primary">
        Since you arrived, digital payment fraud has cost India about
      </p>
      <p
        aria-hidden="true"
        data-meter
        className="flex h-[1.2em] items-start font-display text-numeral text-text-danger tabular-nums max-[24rem]:text-[2.125rem]"
        style={{ lineHeight: 1.2 }}
      >
        {characters.map((c, i) => {
          // Keyed from the right, so each wheel keeps its place as the number grows.
          const key = characters.length - i;
          return DIGITS.includes(c) ? (
            <Wheel key={key} digit={Number(c)} />
          ) : (
            <span key={key} className={c === "," ? "w-[0.3em]" : "pr-[0.08em]"}>
              {c}
            </span>
          );
        })}
      </p>
      <div className="flex flex-wrap items-center gap-x-md gap-y-2xs text-body-sm text-text-secondary">
        <p>
          That&apos;s {formatINR(roundedRate)} a second, averaged from the frauds reported in 2025.
        </p>
        <button
          type="button"
          onClick={() => {
            setPaused((p) => !p);
          }}
          className="min-h-11 cursor-pointer underline decoration-border-strong underline-offset-4 hover:text-text-primary"
        >
          {paused ? "Resume counter" : "Pause counter"}
        </button>
      </div>
    </div>
  );
}
