import { describe, expect, it } from "vitest";
import { parseProgress } from "./progress";

const player = "7f0c1c0e-4c1c-4d3a-9d53-0d6b1f0a2b11";

describe("parseProgress", () => {
  it("reads back what was saved", () => {
    const saved = { player, college: "cbit", digits: { 1: 0, 2: 9 } };
    expect(parseProgress(JSON.stringify(saved))).toEqual(saved);
  });

  it("drops anything it didn't write", () => {
    const raw = JSON.stringify({ player, college: "nope", digits: { 1: 12, x: 3, 2: "4", 3: 5 } });
    expect(parseProgress(raw)).toEqual({ player, college: null, digits: { 3: 5 } });
  });

  it.each([null, "", "{", "null", "[]", '"x"', '{"player":"me"}'])("gives up on %s", (raw) => {
    expect(parseProgress(raw)).toBeNull();
  });
});
