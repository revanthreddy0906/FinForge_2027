import type { CasePayment } from "./types";

export type PaymentVerdict = "caught" | "missed" | "blocked" | "cleared";

export interface CaseResult {
  /** 0 to 100. */
  score: number;
  caught: number;
  missed: number;
  /** Genuine payments that were flagged. */
  blocked: number;
  savedRupees: number;
  lostRupees: number;
}

/** Points lost for each fraud missed; blocking a genuine customer costs half as much. */
export const MISSED_PENALTY = 20;
export const BLOCKED_PENALTY = 10;

export function verdictOf(id: number, flagged: ReadonlySet<number>, frauds: ReadonlySet<number>) {
  if (frauds.has(id)) return flagged.has(id) ? "caught" : "missed";
  return flagged.has(id) ? "blocked" : "cleared";
}

export function scoreCase(
  payments: readonly CasePayment[],
  flagged: ReadonlySet<number>,
  frauds: ReadonlySet<number>,
): CaseResult {
  const result = { caught: 0, missed: 0, blocked: 0, savedRupees: 0, lostRupees: 0 };
  for (const p of payments) {
    const verdict: PaymentVerdict = verdictOf(p.id, flagged, frauds);
    if (verdict === "caught") {
      result.caught += 1;
      result.savedRupees += p.amount;
    } else if (verdict === "missed") {
      result.missed += 1;
      result.lostRupees += p.amount;
    } else if (verdict === "blocked") {
      result.blocked += 1;
    }
  }
  const score = 100 - result.missed * MISSED_PENALTY - result.blocked * BLOCKED_PENALTY;
  return { ...result, score: Math.max(0, score) };
}

/** One line on how it went, from the score alone. */
export function resultHeadline(score: number): string {
  if (score === 100) return "Perfect case. Nothing got past you.";
  if (score >= 80) return "Sharp work. Almost nothing got past you.";
  if (score >= 50) return "Good instincts. A few got away.";
  return "This one was built to fool you. Try it again.";
}
