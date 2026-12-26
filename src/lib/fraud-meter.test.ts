import { describe, expect, it } from "vitest";
import { fraudCost, FRAUD_RUPEES_PER_SECOND, roundedRate } from "./fraud-meter";

describe("fraud meter", () => {
  it("runs at about ₹7,270 a second", () => {
    expect(FRAUD_RUPEES_PER_SECOND).toBeCloseTo(7271.4, 1);
    expect(roundedRate).toBe(7270);
  });
  it("reads about ₹4,36,000 after a minute", () => {
    expect(fraudCost(60_000)).toBe(436_282);
  });
  it("starts at zero and never runs backwards", () => {
    expect(fraudCost(0)).toBe(0);
    expect(fraudCost(-5)).toBe(0);
  });
});
