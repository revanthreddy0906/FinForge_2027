import { describe, expect, it, vi } from "vitest";
import { checkVaultCase, notYetMessage, vaultCopy, type VaultCheckDeps } from "./check";

const input = {
  player: "7f0c1c0e-4c1c-4d3a-9d53-0d6b1f0a2b11",
  caseNo: 1,
  flagged: [2, 5],
  college: "cbit",
};
const deps = (over: Partial<VaultCheckDeps> = {}) => ({
  allowRequest: vi.fn(() => Promise.resolve(true)),
  checkCase: vi.fn(() => Promise.resolve({ status: "cracked", digit: 0, debrief: "x" } as const)),
  ...over,
});

describe("checkVaultCase", () => {
  it("passes the database's answer through", async () => {
    const d = deps();
    expect(await checkVaultCase(input, d)).toEqual({ status: "cracked", digit: 0, debrief: "x" });
    expect(d.checkCase).toHaveBeenCalledWith(input);
  });

  it.each([
    ["a case that isn't open", { ...input, caseNo: 3 }],
    ["an unknown college", { ...input, college: "hogwarts" }],
    ["repeated payments", { ...input, flagged: [2, 2] }],
    ["too many payments", { ...input, flagged: Array.from({ length: 31 }, (_, i) => i + 1) }],
    ["a player id that isn't a uuid", { ...input, player: "me" }],
    ["extra fields", { ...input, digit: 4 }],
    ["nothing", null],
  ])("refuses %s before touching the database", async (_name, raw) => {
    const d = deps();
    expect(await checkVaultCase(raw, d)).toEqual({ status: "error", message: vaultCopy.invalid });
    expect(d.checkCase).not.toHaveBeenCalled();
  });

  it("stops at the rate limit", async () => {
    const d = deps({ allowRequest: () => Promise.resolve(false) });
    expect(await checkVaultCase(input, d)).toEqual({ status: "error", message: vaultCopy.limited });
    expect(d.checkCase).not.toHaveBeenCalled();
  });

  it("explains a locked case, an unreachable database and a crash", async () => {
    const run = (checkCase: VaultCheckDeps["checkCase"]) =>
      checkVaultCase(input, deps({ checkCase: vi.fn(checkCase) }));
    expect(await run(() => Promise.resolve("locked"))).toMatchObject({ message: vaultCopy.locked });
    expect(await run(() => Promise.resolve(null))).toMatchObject({
      message: vaultCopy.unavailable,
    });
    expect(await run(() => Promise.reject(new Error("down")))).toMatchObject({
      message: vaultCopy.unavailable,
    });
  });
});

describe("notYetMessage", () => {
  it("says how close the answer was without naming payments", () => {
    expect(notYetMessage(1, 3, 0)).toBe(
      "You found 1 of 3 scam payments. The rest are still in there.",
    );
    expect(notYetMessage(3, 3, 1)).toContain("blocked 1 genuine one.");
    expect(notYetMessage(0, 3, 2)).toContain("blocked 2 genuine ones.");
  });
});
