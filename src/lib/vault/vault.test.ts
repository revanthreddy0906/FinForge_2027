import { describe, expect, it } from "vitest";
import { vaultGames, type LimitGame } from "@/config/vault";
import { checkLimit } from "./limit";
import { parseProgress, serializeProgress } from "./progress";

describe("vault games", () => {
  it("give a four-digit PIN", () => {
    expect(vaultGames.map((g) => g.digit).join("")).toBe("2027");
  });

  it("have exactly one answer per choice game, and a hint for every wrong pick", () => {
    for (const game of vaultGames) {
      if (game.kind !== "choice") continue;
      expect(game.options.filter((o) => o.hint === undefined)).toHaveLength(1);
    }
  });
});

describe("limit game", () => {
  const game = vaultGames.find((g): g is LimitGame => g.kind === "limit");
  const check = (limit: number) => checkLimit(game?.payments ?? [], limit);

  it("says which way to go", () => {
    expect(check(50_000)).toEqual({
      solved: false,
      hint: "This limit still allows ₹60,500 in fraudulent payments. Try a lower limit.",
    });
    expect(check(19_000)).toEqual({
      solved: false,
      hint: "This limit still allows ₹18,500 in fraudulent payments. Try a lower limit.",
    });
    expect(check(4000)).toEqual({
      solved: false,
      hint: "This limit also blocks Sunita's own payment of ₹5,000. Try a higher limit.",
    });
  });

  it("accepts any limit between her biggest payment and the thief's smallest", () => {
    expect(check(5000)).toEqual({ solved: true });
    expect(check(18_000)).toEqual({ solved: true });
  });
});

describe("saved progress", () => {
  it("survives a round trip", () => {
    for (const p of [
      { won: 0, open: false },
      { won: 3, open: false },
      { won: 4, open: true },
    ]) {
      expect(parseProgress(serializeProgress(p), 4)).toEqual(p);
    }
  });

  it("starts over when nothing usable is saved", () => {
    for (const bad of [null, "", "9", "-1", "{}", "4.5"]) {
      expect(parseProgress(bad, 4)).toEqual({ won: 0, open: false });
    }
  });
});
