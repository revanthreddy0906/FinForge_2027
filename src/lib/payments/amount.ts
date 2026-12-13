import { event } from "@/config/event";
import { formatINR } from "@/lib/format-inr";

/** Fee per member in paise, the unit Razorpay works in. */
export const feePerMemberPaise = Math.round(event.fee.perMemberRupees * 100);

/** Fee for a team of `members` people, in paise. */
export function teamFeePaise(members: number): number {
  if (members !== event.team.size) {
    throw new RangeError(`team size must be ${String(event.team.size)}`);
  }
  return members * feePerMemberPaise;
}

/** "₹3,495" for 349500 paise. Fees are whole rupees. */
export function formatPaise(paise: number): string {
  return formatINR(paise / 100);
}

/** "5 × ₹699" for the fee breakdown. */
export function feeBreakdown(members: number): string {
  return `${String(members)} × ${formatINR(event.fee.perMemberRupees)}`;
}
