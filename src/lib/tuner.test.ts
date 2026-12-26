import { describe, expect, it } from "vitest";
import { outcomeAt, tallyAt, tunerPayments, tunerVerdict } from "./tuner";

const settings = Array.from({ length: 101 }, (_, i) => i);

describe("tuner", () => {
  it("has 120 payments, 12 of them fraud, all scored 0 to 100", () => {
    expect(tunerPayments).toHaveLength(120);
    expect(tunerPayments.filter((p) => p.fraud)).toHaveLength(12);
    for (const p of tunerPayments) {
      expect(p.risk).toBeGreaterThanOrEqual(0);
      expect(p.risk).toBeLessThanOrEqual(100);
    }
  });
  it("blocks nothing at 0 and everything at 100", () => {
    expect(tallyAt(0)).toEqual({ caught: 0, missed: 12, blocked: 0, passed: 108 });
    expect(tallyAt(100)).toEqual({ caught: 12, missed: 0, blocked: 108, passed: 0 });
  });
  it("only ever catches and blocks more as it gets stricter", () => {
    for (const s of settings.slice(1)) {
      expect(tallyAt(s).caught).toBeGreaterThanOrEqual(tallyAt(s - 1).caught);
      expect(tallyAt(s).blocked).toBeGreaterThanOrEqual(tallyAt(s - 1).blocked);
    }
  });
  it("has no perfect setting", () => {
    expect(settings.some((s) => tallyAt(s).missed === 0 && tallyAt(s).blocked === 0)).toBe(false);
  });
  it("shows every verdict somewhere along the slider", () => {
    expect(new Set(settings.map((s) => tunerVerdict(tallyAt(s)))).size).toBe(5);
  });
  it("names all four outcomes", () => {
    expect(outcomeAt({ fraud: true, risk: 60 }, 50)).toBe("caught");
    expect(outcomeAt({ fraud: true, risk: 40 }, 50)).toBe("missed");
    expect(outcomeAt({ fraud: false, risk: 60 }, 50)).toBe("blocked");
    expect(outcomeAt({ fraud: false, risk: 40 }, 50)).toBe("passed");
  });
});
