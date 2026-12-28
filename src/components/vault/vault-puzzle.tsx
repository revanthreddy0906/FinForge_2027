"use client";

import { useEffect, useRef, useState } from "react";
import { vaultGames } from "@/config/vault";
import { track } from "@/lib/analytics/track";
import { readStored, writeStored } from "@/lib/browser/stored";
import {
  freshProgress,
  parseProgress,
  PROGRESS_KEY,
  serializeProgress,
  type VaultProgress,
} from "@/lib/vault/progress";
import { Button } from "../ui/button";
import { ChoicePlay } from "./choice-game";
import { LimitPlay } from "./limit-game";
import { VaultDoor } from "./vault-door";
import { VaultOpened } from "./vault-opened";

const last = vaultGames.length - 1;

function Pin({ won }: { won: number }) {
  return (
    <ol aria-label="Vault PIN" className="flex gap-xs sm:gap-sm">
      {vaultGames.map((game, i) => {
        const found = i < won;
        return (
          <li
            key={game.title}
            className={`grid h-14 w-11 place-items-center rounded-xs border bg-bg-deep font-display text-heading-2 sm:h-16 sm:w-14 ${found ? "border-bg-accent text-text-accent" : i === won ? "border-border-strong text-text-secondary" : "border-border-default text-text-muted"}`}
          >
            <span aria-hidden="true" className={found ? "vault-digit" : undefined}>
              {found ? game.digit : "?"}
            </span>
            <span className="sr-only">
              {found
                ? `Digit ${String(i + 1)} is ${String(game.digit)}`
                : `Digit ${String(i + 1)} not found yet`}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** One vault, four digits, one short game per digit. Progress stays in this browser only. */
export function VaultPuzzle() {
  const [progress, setProgress] = useState<VaultProgress>(freshProgress);
  const [current, setCurrent] = useState(0);
  const vaultRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const wonRef = useRef<HTMLHeadingElement>(null);
  /** What to focus after the next render. Null on load, so the page never steals focus. */
  const focusNext = useRef<"title" | "won" | null>(null);

  useEffect(() => {
    const saved = parseProgress(readStored(PROGRESS_KEY), vaultGames.length);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
    setProgress(saved);
    setCurrent(Math.min(saved.won, last));
  }, []);

  useEffect(() => {
    if (focusNext.current === "won") wonRef.current?.focus({ preventScroll: true });
    if (focusNext.current === "title") titleRef.current?.focus({ preventScroll: true });
    focusNext.current = null;
  });

  function save(next: VaultProgress) {
    setProgress(next);
    writeStored(PROGRESS_KEY, serializeProgress(next));
  }

  /** Brings the vault back to the top. The ref is on the grid because the vault itself is sticky. */
  function showVault() {
    vaultRef.current?.scrollIntoView({ block: "start" });
  }

  const game = vaultGames.at(current);
  if (!game) return null;
  const solved = progress.won > current;

  function solve() {
    focusNext.current = "won";
    save({ won: current + 1, open: false });
    track("vault_digit_won", { game: current + 1 });
  }

  return (
    <div
      ref={vaultRef}
      className="grid scroll-mt-20 gap-xl lg:scroll-mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-3xl"
    >
      <div className="flex items-center gap-lg max-lg:flex-col lg:sticky lg:top-28 lg:flex-col lg:gap-2xl lg:self-start">
        <VaultDoor
          digits={vaultGames.slice(0, progress.won).map((g) => g.digit)}
          open={progress.open}
          className={`w-full ${progress.open ? "max-w-72" : "max-w-44"} sm:max-w-72 lg:max-w-96`}
        />
        <Pin won={progress.won} />
      </div>

      {progress.open ? (
        <VaultOpened
          titleRef={titleRef}
          onRestart={() => {
            focusNext.current = "title";
            save(freshProgress);
            setCurrent(0);
          }}
        />
      ) : (
        <section
          aria-labelledby="game-title"
          className="flex flex-col gap-lg self-start rounded-md border border-border-strong bg-bg-deep p-lg sm:p-xl"
        >
          <header className="flex flex-col gap-xs">
            <p className="text-body-sm text-text-signal">
              Challenge {current + 1} of {vaultGames.length}
            </p>
            <h2
              id="game-title"
              ref={titleRef}
              tabIndex={-1}
              className="font-display text-heading-2 text-balance text-text-display outline-none"
            >
              {game.title}
            </h2>
            <p className="text-body-lg text-text-secondary">{game.brief}</p>
          </header>
          {game.kind === "choice" ? (
            <ChoicePlay key={current} game={game} solved={solved} onSolved={solve} />
          ) : (
            <LimitPlay key={current} game={game} solved={solved} onSolved={solve} />
          )}
          {solved && (
            <div className="flex flex-col items-start gap-md border-t border-border-default pt-lg">
              <h3
                ref={wonRef}
                tabIndex={-1}
                className="font-display text-heading-3 text-text-accent outline-none"
              >
                Correct. Digit {current + 1} is {game.digit}.
              </h3>
              <p className="text-body text-text-primary">{game.lesson}</p>
              {current < last ? (
                <Button
                  arrow
                  onClick={() => {
                    focusNext.current = "title";
                    setCurrent(current + 1);
                    showVault();
                  }}
                >
                  Next challenge
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    focusNext.current = "title";
                    save({ won: vaultGames.length, open: true });
                    track("vault_opened");
                    showVault();
                  }}
                >
                  Open the vault
                </Button>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
