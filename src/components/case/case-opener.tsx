"use client";

import dynamic from "next/dynamic";
import { useRef, useState, type ReactNode } from "react";
import { track } from "@/lib/analytics/track";
import { Button } from "../ui/button";

const load = () => import("./case-game").then((m) => m.CaseGame);
const CaseGame = dynamic(load, {
  loading: () => <p className="p-xl text-body text-text-secondary">Opening the statement…</p>,
});

/** The case's cover: the briefing until someone opens it, then the statement in its place. */
export function CaseOpener({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<"closed" | "timed" | "relaxed">("closed");
  const [round, setRound] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  function open(next: "timed" | "relaxed") {
    setMode(next);
    setRound((r) => r + 1);
    track("case_opened", { timed: next === "timed" });
  }

  // Fetch the game as soon as someone reaches for it, so the click feels instant.
  const warm = () => void load().catch(() => undefined);

  return (
    <div
      ref={panelRef}
      className="scroll-mt-20 rounded-md border border-border-strong bg-bg-deep md:scroll-mt-24"
    >
      {mode === "closed" ? (
        <div
          className="grid gap-xl p-lg sm:p-xl lg:grid-cols-[1.3fr_1fr] lg:gap-3xl lg:p-2xl"
          onPointerEnter={warm}
          onFocus={warm}
        >
          {children}
          <div className="flex flex-col justify-end gap-sm">
            <Button
              onClick={() => {
                open("timed");
              }}
            >
              Open the statement
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                open("relaxed");
              }}
            >
              Play without the clock
            </Button>
          </div>
        </div>
      ) : (
        <CaseGame
          key={round}
          timed={mode === "timed"}
          onRestart={() => {
            open(mode);
            panelRef.current?.scrollIntoView({ block: "start" });
          }}
        />
      )}
    </div>
  );
}
