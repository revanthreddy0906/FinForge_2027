import type { LimitPayment } from "@/config/vault";
import { formatINR } from "@/lib/format-inr";

export type LimitResult = { solved: true } | { solved: false; hint: string };

/** A payment goes through when it is no bigger than the limit. */
export function goesThrough(payment: LimitPayment, limit: number): boolean {
  return payment.amount <= limit;
}

/** Solved when the limit lets through every real payment and none of the thief's. */
export function checkLimit(payments: readonly LimitPayment[], limit: number): LimitResult {
  const stolen = payments.filter((p) => p.thief && goesThrough(p, limit));
  if (stolen.length > 0) {
    const lost = stolen.reduce((sum, p) => sum + p.amount, 0);
    return {
      solved: false,
      hint: `This limit still allows ${formatINR(lost)} in fraudulent payments. Try a lower limit.`,
    };
  }
  const blocked = payments.find((p) => !p.thief && !goesThrough(p, limit));
  if (blocked) {
    return {
      solved: false,
      hint: `This limit also blocks ${blocked.who}'s own payment of ${formatINR(blocked.amount)}. Try a higher limit.`,
    };
  }
  return { solved: true };
}
