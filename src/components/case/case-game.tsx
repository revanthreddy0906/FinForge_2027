"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { trainingCase, trainingDecoys, trainingFrauds } from "@/config/training-case";
import { track } from "@/lib/analytics/track";
import { resultHeadline, scoreCase, verdictOf } from "@/lib/cases/score";
import { formatINR } from "@/lib/format-inr";
import { Button, ButtonLink } from "../ui/button";
import { StatementList } from "./statement-list";

const BadgeMaker = dynamic(() => import("./badge-maker").then((m) => m.BadgeMaker));

const SECONDS = 60;
const frauds: ReadonlySet<number> = new Set(trainingFrauds.keys());
/** Spoken at these moments only, not every second. */
const announceAt = new Set([30, 10]);

/** The running case: loaded when someone opens it, so the home page doesn't carry it. */
export function CaseGame({ timed, onRestart }: { timed: boolean; onRestart: () => void }) {
  const [flagged, setFlagged] = useState<ReadonlySet<number>>(new Set());
  const [left, setLeft] = useState(SECONDS);
  const [done, setDone] = useState(false);
  const [badge, setBadge] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timed || done) return;
    const deadline = performance.now() + SECONDS * 1000;
    const id = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
      setLeft(seconds);
      if (seconds === 0) setDone(true);
    }, 200);
    return () => {
      window.clearInterval(id);
    };
  }, [timed, done]);

  // Opening the case and finishing it both replace what's on screen, so focus follows.
  useEffect(() => {
    if (done) headingRef.current?.focus();
    else boardRef.current?.focus({ preventScroll: true });
  }, [done]);

  const result = useMemo(() => scoreCase(trainingCase.payments, flagged, frauds), [flagged]);

  useEffect(() => {
    if (done) track("case_finished", { score: result.score });
  }, [done, result.score]);

  function toggle(id: number) {
    setFlagged((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  if (done) {
    const tallies = [
      [formatINR(result.savedRupees), "saved", "text-text-accent"],
      [formatINR(result.lostRupees), "lost to fraud you missed", "text-text-danger"],
      [
        String(result.blocked),
        result.blocked === 1 ? "genuine payment blocked" : "genuine payments blocked",
        "text-text-display",
      ],
    ] as const;
    return (
      <div className="flex flex-col">
        <div className="flex flex-col gap-lg p-lg sm:p-xl">
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-heading-2 text-balance text-text-display outline-none"
          >
            {resultHeadline(result.score)}
          </h3>
          <div className="grid gap-lg md:grid-cols-[auto_1fr] md:gap-2xl">
            <p className="flex items-baseline gap-xs font-display text-text-accent">
              <span className="text-numeral">{result.score}</span>
              <span className="text-body text-text-secondary">out of 100</span>
            </p>
            <dl className="grid gap-sm sm:grid-cols-3 sm:gap-lg">
              {tallies.map(([value, label, tone]) => (
                <div key={label} className="flex items-baseline gap-sm sm:flex-col sm:gap-2xs">
                  <dt className="order-2 text-body-sm text-text-secondary">{label}</dt>
                  <dd className={`order-1 font-display text-heading-4 tabular-nums ${tone}`}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-sm sm:flex-row sm:flex-wrap">
            {!badge && (
              <Button
                onClick={() => {
                  setBadge(true);
                }}
              >
                Make my badge
              </Button>
            )}
            <ButtonLink href="/vault" prefetch={false} variant="secondary">
              Take a vault case
            </ButtonLink>
            <Button variant="ghost" onClick={onRestart}>
              Try again
            </Button>
          </div>
        </div>
        {badge && (
          <div className="border-t border-border-default p-lg sm:p-xl">
            <BadgeMaker score={result.score} />
          </div>
        )}
        <div className="border-t border-border-default">
          <StatementList
            label="Payments, with how you did on each"
            payments={trainingCase.payments}
            flagged={flagged}
            onToggle={toggle}
            reveal={(id) => ({
              verdict: verdictOf(id, flagged, frauds),
              why: trainingFrauds.get(id) ?? trainingDecoys.get(id),
            })}
          />
        </div>
      </div>
    );
  }

  return (
    <div ref={boardRef} tabIndex={-1} className="outline-none">
      <div className="sticky top-16 z-10 flex items-center gap-md border-b border-border-default bg-bg-deep px-md py-sm sm:px-lg md:top-20">
        <div className="flex min-w-0 flex-1 flex-col gap-xs">
          <p className="flex flex-wrap items-baseline gap-x-md text-body-sm text-text-secondary">
            {timed ? (
              <span
                className={`font-mono text-heading-4 tabular-nums ${left <= 10 ? "text-text-danger" : "text-text-primary"}`}
              >
                0:{String(left).padStart(2, "0")}
              </span>
            ) : (
              <span className="text-label text-text-primary">No clock</span>
            )}
            <span>{flagged.size} flagged</span>
          </p>
          {timed && (
            <span aria-hidden="true" className="block h-0.5 overflow-hidden bg-bg-raised">
              <span
                className={`block h-full origin-left transition-transform duration-(--duration-fast) ease-linear ${left <= 10 ? "bg-border-danger" : "bg-bg-accent"}`}
                style={{ transform: `scaleX(${String(left / SECONDS)})` }}
              />
            </span>
          )}
        </div>
        <Button
          onClick={() => {
            setDone(true);
          }}
        >
          Close the case
        </Button>
      </div>
      <p aria-live="assertive" className="sr-only">
        {timed && announceAt.has(left) ? `${String(left)} seconds left` : ""}
      </p>
      <StatementList
        label="Payments. Press the ones that look like fraud."
        payments={trainingCase.payments}
        flagged={flagged}
        onToggle={toggle}
      />
    </div>
  );
}
