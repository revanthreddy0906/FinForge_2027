"use client";

import { useState } from "react";
import type { ChoiceGame, ChoiceOption } from "@/config/vault";
import { formatINR } from "@/lib/format-inr";

interface ChoiceGameProps {
  game: ChoiceGame;
  solved: boolean;
  onSolved: () => void;
}

function OptionBody({ option }: { option: ChoiceOption }) {
  return (
    <span className="flex items-start justify-between gap-md">
      <span className="flex min-w-0 flex-col gap-2xs">
        {option.label && <span className="text-body-sm text-text-secondary">{option.label}</span>}
        <span className="text-body text-text-primary">{option.text}</span>
        {option.detail && <span className="text-body-sm text-text-secondary">{option.detail}</span>}
      </span>
      {option.amount !== undefined && (
        <span className="shrink-0 font-display text-heading-4 text-text-display tabular-nums">
          {formatINR(option.amount)}
        </span>
      )}
    </span>
  );
}

/** Tap the right one. A wrong pick explains itself and stays crossed off; there's no penalty. */
export function ChoicePlay({ game, solved, onSolved }: ChoiceGameProps) {
  const [tried, setTried] = useState<ReadonlySet<number>>(new Set());
  const [hint, setHint] = useState("");

  function pick(index: number, option: ChoiceOption) {
    if (solved || tried.has(index)) return;
    if (option.hint === undefined) {
      onSolved();
      return;
    }
    setTried((current) => new Set(current).add(index));
    setHint(option.hint);
  }

  return (
    <div className="flex flex-col gap-lg">
      {game.request && (
        <div className="flex max-w-88 flex-col gap-2xs rounded-md border border-border-strong bg-bg-surface p-lg">
          <p className="text-body-sm text-text-secondary">Request from {game.request.from}</p>
          <p className="font-display text-heading-1 text-text-display tabular-nums">
            {formatINR(game.request.amount)}
          </p>
          <p className="text-body text-text-primary">{game.request.note}</p>
        </div>
      )}
      <ul className="flex flex-col gap-sm">
        {game.options.map((option, i) => {
          const answer = option.hint === undefined;
          const out = tried.has(i) || (solved && !answer);
          return (
            <li key={option.text}>
              <button
                type="button"
                aria-disabled={solved || tried.has(i)}
                onClick={() => {
                  pick(i, option);
                }}
                className={
                  "block min-h-14 w-full rounded-sm border p-md text-left transition-[background-color,border-color,opacity] duration-(--duration-fast) ease-standard " +
                  (solved && answer
                    ? "border-bg-accent bg-bg-raised"
                    : out
                      ? "border-border-subtle bg-transparent opacity-50"
                      : "border-border-strong bg-bg-surface hover:border-bg-accent hover:bg-bg-raised")
                }
              >
                <OptionBody option={option} />
              </button>
            </li>
          );
        })}
      </ul>
      {!solved && (
        <p role="status" className="min-h-[3.25rem] text-body text-text-primary">
          {hint}
        </p>
      )}
    </div>
  );
}
