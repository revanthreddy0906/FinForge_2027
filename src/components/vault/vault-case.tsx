"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useTransition } from "react";
import { checkVaultCaseAction } from "@/app/vault/actions";
import { track } from "@/lib/analytics/track";
import type { CaseFile } from "@/lib/cases/types";
import { notYetMessage, vaultCopy, type VaultCheckResult } from "@/lib/vault/check";
import { NodeDot } from "../brand/node-dot";
import { StatementList } from "../case/statement-list";
import { Button } from "../ui/button";

const BadgeMaker = dynamic(() => import("../case/badge-maker").then((m) => m.BadgeMaker));

interface VaultCaseProps {
  caseNo: number;
  file: CaseFile;
  player: string;
  college: string | null;
  onCracked: (digit: number) => void;
}

/** One vault case: flag every payment in the scam, then hand it in. The server holds the answer. */
export function VaultCasePlay({ caseNo, file, player, college, onCracked }: VaultCaseProps) {
  const [flagged, setFlagged] = useState<ReadonlySet<number>>(new Set());
  const [result, setResult] = useState<VaultCheckResult | null>(null);
  const [badge, setBadge] = useState(false);
  const [checking, startChecking] = useTransition();
  const crackedRef = useRef<HTMLHeadingElement>(null);
  const cracked = result?.status === "cracked";

  useEffect(() => {
    if (cracked) crackedRef.current?.focus();
  }, [cracked]);

  function toggle(id: number) {
    setResult(null);
    setFlagged((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  function check() {
    startChecking(async () => {
      let answer: VaultCheckResult;
      try {
        answer = await checkVaultCaseAction({ player, caseNo, flagged: [...flagged], college });
      } catch {
        // Offline, or the site was updated since this page loaded.
        answer = { status: "error", message: vaultCopy.unavailable };
      }
      setResult(answer);
      track("vault_case_checked", { case_no: caseNo, cracked: answer.status === "cracked" });
      if (answer.status === "cracked") onCracked(answer.digit);
    });
  }

  return (
    <div className="border-t border-border-default">
      <div className="flex flex-col gap-sm p-md text-body text-text-secondary sm:p-lg">
        <p className="text-text-primary">
          Flag every payment that belongs to a scam, bait included. One wrong flag keeps the vault
          shut.
        </p>
        <ul className="flex flex-col gap-2xs text-body-sm">
          {file.facts.map((fact) => (
            <li key={fact} className="flex items-baseline gap-sm">
              <NodeDot kind="solid" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-border-subtle">
        <StatementList
          label="Payments. Press the ones that belong to a scam."
          payments={file.payments}
          flagged={flagged}
          onToggle={toggle}
          disabled={checking || cracked}
        />
      </div>
      <div className="flex flex-col gap-md border-t border-border-default p-md sm:p-lg">
        {result?.status === "cracked" ? (
          <>
            <h3
              ref={crackedRef}
              tabIndex={-1}
              className="font-display text-heading-3 text-text-accent outline-none"
            >
              Cracked. Digit {caseNo} is {result.digit}.
            </h3>
            <p className="max-w-[40rem] text-body text-text-primary">{result.debrief}</p>
            {badge ? (
              <BadgeMaker score={100} />
            ) : (
              <div>
                <Button
                  onClick={() => {
                    setBadge(true);
                  }}
                >
                  Make my badge
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col gap-sm sm:flex-row sm:items-center sm:gap-lg">
            <Button onClick={check} disabled={checking || flagged.size === 0}>
              {checking ? "Checking…" : "Check my flags"}
            </Button>
            <p role="status" className="min-h-[1.625rem] text-body text-text-primary">
              {result?.status === "not-yet" &&
                notYetMessage(result.caught, result.scams, result.blocked)}
              {result?.status === "error" && result.message}
              {!result && flagged.size > 0 && !checking && `${String(flagged.size)} flagged`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
