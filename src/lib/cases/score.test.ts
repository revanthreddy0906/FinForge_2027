import { describe, expect, it } from "vitest";
import { trainingCase, trainingDecoys, trainingFrauds } from "@/config/training-case";
import { resultHeadline, scoreCase, verdictOf } from "./score";

const frauds = new Set(trainingFrauds.keys());
const all = trainingCase.payments.map((p) => p.id);
const score = (flagged: number[]) => scoreCase(trainingCase.payments, new Set(flagged), frauds);

describe("training case", () => {
  it("has 12 payments numbered in order, and answers that exist", () => {
    expect(all).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
    for (const id of [...trainingFrauds.keys(), ...trainingDecoys.keys()])
      expect(all).toContain(id);
    for (const id of trainingDecoys.keys()) expect(frauds.has(id)).toBe(false);
  });
});

describe("scoreCase", () => {
  it("gives 100 only for the exact answer", () => {
    expect(score([...frauds])).toEqual({
      score: 100,
      caught: 5,
      missed: 0,
      blocked: 0,
      savedRupees: 75_409,
      lostRupees: 0,
    });
  });
  it("gives 0 for flagging nothing and little for flagging everything", () => {
    expect(score([])).toMatchObject({ score: 0, missed: 5, lostRupees: 75_409 });
    expect(score(all)).toMatchObject({ score: 30, caught: 5, blocked: 7 });
  });
  it("costs more to miss a fraud than to block a customer", () => {
    expect(score([3, 4, 6, 9]).score).toBe(80);
    expect(score([...frauds, 7]).score).toBe(90);
  });
  it("never goes below zero", () => {
    expect(score([1, 2, 5, 7, 8, 10, 11]).score).toBe(0);
  });
});

describe("verdictOf", () => {
  it("covers all four outcomes", () => {
    const flagged = new Set([3, 7]);
    expect([3, 4, 7, 1].map((id) => verdictOf(id, flagged, frauds))).toEqual([
      "caught",
      "missed",
      "blocked",
      "cleared",
    ]);
  });
});

it("has a headline for every score", () => {
  expect(new Set([100, 80, 50, 0].map(resultHeadline)).size).toBe(4);
});
