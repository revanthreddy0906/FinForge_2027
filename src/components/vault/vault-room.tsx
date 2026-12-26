"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { colleges } from "@/config/colleges";
import { vaultCases } from "@/config/vault";
import { readStored, writeStored } from "@/lib/browser/stored";
import { parseProgress, PROGRESS_KEY, type VaultProgress } from "@/lib/vault/progress";
import { Button } from "../ui/button";
import { Bezel, Dial, Hub, Treasure } from "./dial-shapes";

const VaultCasePlay = dynamic(() => import("./vault-case").then((m) => m.VaultCasePlay), {
  loading: () => <p className="p-lg text-body text-text-secondary">Opening the case…</p>,
});

/** The dial turns to the last digit won, and the door swings open once every digit is in. */
function VaultDoor({ digit, open }: { digit: number | null; open: boolean }) {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-72 md:max-w-96">
      <Treasure />
      <span className={`vault-door absolute inset-0 block ${open ? "is-open" : ""}`}>
        <span
          className="vault-turn absolute inset-[3%] block"
          style={{ transform: `rotate(${String((digit ?? 0) * -36)}deg)` }}
        >
          <Dial />
        </span>
        <Hub />
      </span>
      <Bezel />
    </div>
  );
}

/** The part of the vault that remembers the player: the dial, the code, the college and the cases. */
export function VaultRoom() {
  // Null until the browser has read what's saved, so the server and first render agree.
  const [progress, setProgress] = useState<VaultProgress | null>(null);
  const [openCase, setOpenCase] = useState<number | null>(null);
  const [latest, setLatest] = useState<number | null>(null);

  // The latest progress, for a check that answers after the player has changed something else.
  const latestProgress = useRef<VaultProgress | null>(null);

  useEffect(() => {
    const saved = parseProgress(readStored(PROGRESS_KEY));
    const first = saved ?? { player: crypto.randomUUID(), college: null, digits: {} };
    // Set together with the state, so a choice made the instant the form unlocks isn't lost.
    latestProgress.current = first;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
    setProgress(first);
  }, []);

  function save(change: (current: VaultProgress) => VaultProgress) {
    if (!latestProgress.current) return;
    const next = change(latestProgress.current);
    latestProgress.current = next;
    setProgress(next);
    writeStored(PROGRESS_KEY, JSON.stringify(next));
  }

  const digits = new Map(Object.entries(progress?.digits ?? {}).map(([no, d]) => [Number(no), d]));
  const won = vaultCases.filter((c) => digits.has(c.no)).length;
  const shown = latest ?? [...digits.values()].at(-1) ?? null;

  return (
    <div className="grid gap-2xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-3xl">
      <div className="flex flex-col gap-lg lg:sticky lg:top-28 lg:self-start">
        <VaultDoor digit={shown} open={won === vaultCases.length} />
        <div className="flex flex-col items-center gap-sm">
          <ol aria-label="Vault code" className="flex gap-xs sm:gap-sm">
            {vaultCases.map((c) => {
              const digit = digits.get(c.no);
              return (
                <li
                  key={c.no}
                  className={`grid h-14 w-11 place-items-center rounded-xs border bg-bg-deep font-display text-heading-2 sm:w-12 ${digit === undefined ? "border-border-default text-text-muted" : "border-bg-accent text-text-accent"}`}
                >
                  <span aria-hidden="true">{digit ?? "–"}</span>
                  <span className="sr-only">
                    {digit === undefined
                      ? `Digit ${String(c.no)} not found yet`
                      : `Digit ${String(c.no)} is ${String(digit)}`}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="text-body text-text-secondary">
            {won === vaultCases.length
              ? "The vault is open. You cracked it."
              : `${String(won)} of ${String(vaultCases.length)} digits found`}
          </p>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-xl">
        <div className="flex flex-col gap-xs">
          <label htmlFor="vault-college" className="text-label text-text-primary">
            Play for your college
          </label>
          <select
            id="vault-college"
            disabled={!progress}
            value={progress?.college ?? ""}
            onChange={(e) => {
              const college = e.target.value || null;
              save((p) => ({ ...p, college }));
            }}
            className="min-h-12 w-full max-w-[28rem] rounded-xs border border-border-default bg-bg-surface px-md text-body text-text-primary hover:border-border-strong"
          >
            <option value="">Not playing for a college</option>
            {colleges.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <p className="text-body-sm text-text-secondary">
            Every case you solve moves it up the board. We save the college and a random number for
            this browser, not who you are.
          </p>
        </div>

        <ol className="flex flex-col gap-md">
          {vaultCases.map((c) => {
            const digit = digits.get(c.no);
            const isOpen = openCase === c.no && c.file !== null;
            return (
              <li
                key={c.no}
                className={`rounded-md border ${c.file ? "border-border-strong bg-bg-deep" : "border-dashed border-border-default"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-md p-md sm:p-lg">
                  <div className="flex flex-col gap-2xs">
                    <h3
                      className={`font-display text-heading-4 ${c.file ? "text-text-display" : "text-text-muted"}`}
                    >
                      {c.file ? `Case ${String(c.no)}: ${c.title}` : c.title}
                    </h3>
                    <p className="text-body-sm text-text-secondary">
                      {digit !== undefined
                        ? `Solved. Digit ${String(c.no)} is ${String(digit)}.`
                        : c.file
                          ? c.file.customer
                          : `Locked. Opens ${c.opensLabel ?? "on a date to be announced"}.`}
                    </p>
                  </div>
                  {c.file && (
                    <Button
                      variant={isOpen || digit !== undefined ? "secondary" : "primary"}
                      disabled={!progress}
                      aria-expanded={isOpen}
                      aria-controls={`vault-case-${String(c.no)}`}
                      onClick={() => {
                        setOpenCase(isOpen ? null : c.no);
                      }}
                    >
                      {isOpen ? "Put it back" : digit === undefined ? "Open case" : "Look again"}
                    </Button>
                  )}
                </div>
                <div id={`vault-case-${String(c.no)}`} hidden={!isOpen}>
                  {isOpen && c.file && progress && (
                    <VaultCasePlay
                      caseNo={c.no}
                      file={c.file}
                      player={progress.player}
                      college={progress.college}
                      onCracked={(d) => {
                        setLatest(d);
                        save((p) => ({ ...p, digits: { ...p.digits, [c.no]: d } }));
                      }}
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
