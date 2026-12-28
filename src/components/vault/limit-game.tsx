"use client";

import { useState } from "react";
import type { LimitGame } from "@/config/vault";
import { formatINR } from "@/lib/format-inr";
import { checkLimit, goesThrough } from "@/lib/vault/limit";
import { Button } from "../ui/button";

interface LimitGameProps {
  game: LimitGame;
  solved: boolean;
  onSolved: () => void;
}

/** Drag one limit: each payment shows at once whether it would go through. */
export function LimitPlay({ game, solved, onSolved }: LimitGameProps) {
  // Starts wide open. When a solved game is shown again after a reload, any winning limit will do.
  const [limit, setLimit] = useState(() =>
    solved ? Math.max(...game.payments.filter((p) => !p.thief).map((p) => p.amount)) : game.max,
  );
  const [hint, setHint] = useState("");

  function check() {
    const result = checkLimit(game.payments, limit);
    if (result.solved) onSolved();
    else setHint(result.hint);
  }

  return (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-col gap-sm">
        <label htmlFor="vault-limit" className="flex items-baseline justify-between gap-md">
          <span className="text-label text-text-primary">Maximum payment allowed</span>
          <span className="font-display text-heading-2 text-text-accent tabular-nums">
            {formatINR(limit)}
          </span>
        </label>
        <input
          id="vault-limit"
          type="range"
          min={0}
          max={game.max}
          step={game.step}
          value={limit}
          disabled={solved}
          aria-valuetext={formatINR(limit)}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setHint("");
          }}
          className="h-11 w-full cursor-grab accent-(--color-bg-accent) active:cursor-grabbing"
        />
      </div>
      <ul className="flex flex-col">
        {game.payments.map((p) => {
          const through = goesThrough(p, limit);
          return (
            <li
              key={p.detail}
              className="grid grid-cols-[1fr_auto_4rem] items-center gap-md border-b border-border-subtle py-sm"
            >
              <span className="flex min-w-0 flex-col">
                <span
                  className={`text-body-sm ${p.thief ? "text-text-danger" : "text-text-secondary"}`}
                >
                  {p.who}
                </span>
                <span className="text-body text-text-primary">{p.detail}</span>
              </span>
              <span className="text-label text-text-primary tabular-nums">
                {formatINR(p.amount)}
              </span>
              <span
                className={`text-right text-body-sm ${through ? "text-text-accent" : "text-text-secondary"}`}
              >
                {through ? "Allowed" : "Blocked"}
              </span>
            </li>
          );
        })}
      </ul>
      {!solved && (
        <div className="flex flex-col gap-sm sm:flex-row sm:items-center sm:gap-lg">
          <Button onClick={check}>Set the limit</Button>
          <p role="status" className="min-h-[1.625rem] text-body text-text-primary">
            {hint}
          </p>
        </div>
      )}
    </div>
  );
}
