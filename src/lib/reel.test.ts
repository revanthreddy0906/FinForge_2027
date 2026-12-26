import { describe, expect, it } from "vitest";
import { reelDigits } from "./reel";

describe("reelDigits", () => {
  it("lists earlier digits above and the next digit below", () => {
    expect(reelDigits(5, 10, 2)).toEqual([7, 6, 5, 4]);
  });

  it("wraps at the reel's own size", () => {
    expect(reelDigits(0, 6, 2)).toEqual([2, 1, 0, 5]);
    expect(reelDigits(9, 10, 2)).toEqual([1, 0, 9, 8]);
  });

  it("covers a long opening spin", () => {
    const digits = reelDigits(3, 10, 12);
    expect(digits).toHaveLength(14);
    expect(digits[12]).toBe(3);
    expect(digits.every((d) => d >= 0 && d < 10)).toBe(true);
  });
});
