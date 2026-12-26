/**
 * The cost-of-fraud meter: reported digital payment fraud in India in 2025 (RBI discussion paper,
 * April 2026, as on the Theme section), spread evenly over the year. It is an average, not a feed.
 */
export const FRAUD_RUPEES_2025 = 22_931 * 10_000_000;
const SECONDS_IN_2025 = 365 * 24 * 60 * 60;

export const FRAUD_RUPEES_PER_SECOND = FRAUD_RUPEES_2025 / SECONDS_IN_2025;

/** Rupees lost, on average, in the given time. */
export function fraudCost(elapsedMs: number): number {
  return Math.floor((Math.max(0, elapsedMs) / 1000) * FRAUD_RUPEES_PER_SECOND);
}

/** "about ₹7,270": rounded to the nearest ten, because the rate is an average. */
export const roundedRate = Math.round(FRAUD_RUPEES_PER_SECOND / 10) * 10;
