import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { rankFor } from "@/lib/badge/draw";
import { colleges } from "./colleges";
import { trainingCase, trainingDecoys, trainingFrauds } from "./training-case";
import { vaultCases } from "./vault";

describe("cases", () => {
  it("give every payment its own id", () => {
    const files = [trainingCase, ...vaultCases.flatMap((c) => (c.file ? [c.file] : []))];
    for (const { payments } of files) {
      expect(new Set(payments.map((p) => p.id)).size).toBe(payments.length);
    }
  });

  it("explain only payments that are on the home page statement", () => {
    const ids = trainingCase.payments.map((p) => p.id);
    for (const id of [...trainingFrauds.keys(), ...trainingDecoys.keys()]) {
      expect(ids).toContain(id);
    }
  });

  // This repository is public: the vault's answers belong in the database only.
  it("keep the vault's answers out of the code", () => {
    const code = readFileSync("src/config/vault.ts", "utf8");
    expect(code).not.toMatch(/\b(digit|answer|scams|debrief)s?\s*:/i);
  });
});

it("gives every college its own id", () => {
  expect(new Set(colleges.map((c) => c.id)).size).toBe(colleges.length);
});

it("has a rank for every score", () => {
  expect(new Set([0, 50, 100].map(rankFor)).size).toBeGreaterThan(1);
});
