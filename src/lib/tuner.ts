/**
 * "Tune the model": 120 simulated payments, 12 of them fraud, each with a risk score a model might
 * give it. The scores overlap on purpose, so no setting catches every fraud without blocking
 * someone genuine. Fixed numbers, so every visitor sees the same field.
 */
export interface TunerPayment {
  fraud: boolean;
  /** Risk score, 0 to 100. */
  risk: number;
}

export type TunerOutcome = "caught" | "missed" | "blocked" | "passed";

const TOTAL = 120;
const FRAUD_RISK = new Map([
  [7, 91],
  [16, 34],
  [23, 78],
  [38, 62],
  [44, 96],
  [51, 47],
  [63, 71],
  [70, 84],
  [82, 22],
  [95, 57],
  [104, 88],
  [113, 67],
]);

/** Genuine payments mostly score low, with a long tail of odd but honest ones. */
function genuineRisk(i: number): number {
  const spread = ((i * 73) % 101) / 101;
  return Math.round(3 + 80 * spread ** 2.6);
}

export const tunerPayments: readonly TunerPayment[] = Array.from({ length: TOTAL }, (_, i) => {
  const risk = FRAUD_RISK.get(i);
  return risk === undefined ? { fraud: false, risk: genuineRisk(i) } : { fraud: true, risk };
});

/** Strictness 0 blocks nothing; 100 blocks everything. */
export function outcomeAt(p: TunerPayment, strictness: number): TunerOutcome {
  const blocked = p.risk > 100 - strictness;
  if (p.fraud) return blocked ? "caught" : "missed";
  return blocked ? "blocked" : "passed";
}

export function tallyAt(strictness: number): Record<TunerOutcome, number> {
  const tally = { caught: 0, missed: 0, blocked: 0, passed: 0 };
  for (const p of tunerPayments) tally[outcomeAt(p, strictness)] += 1;
  return tally;
}

/** What the current setting means, in a sentence. */
export function tunerVerdict({ missed, blocked }: Record<TunerOutcome, number>): string {
  if (blocked === 0) return "No customer is bothered, and most of the fraud walks through.";
  if (missed === 0) return "Every fraud is stopped, but look how many genuine people are too.";
  if (missed > blocked) return "Customers are happy. The fraudsters are happier.";
  if (blocked > missed * 3) return "Safer, but support is getting a lot of angry calls.";
  return "A fair trade. Now explain it to the customers you blocked.";
}
