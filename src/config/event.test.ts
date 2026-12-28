import { describe, expect, it } from "vitest";
import { formatINR } from "@/lib/format-inr";
import {
  eligibilityLabel,
  event,
  placeLabel,
  placePhrase,
  prizePerStatement,
  teamSizeLabel,
} from "./event";

describe("event config", () => {
  it("keeps the agreed facts", () => {
    expect(event.prizePool).toBe(300_000);
    expect(event.team).toEqual({ size: 5 });
    expect(event.teamCount).toBe(75);
    expect(event.collegeCount).toBe(50);
    expect(teamSizeLabel).toBe("5 members");
  });

  it("names only the city until the venue is announced", () => {
    expect(event.venue).toBeNull();
    expect(placeLabel(null)).toBe("Hyderabad");
    expect(placePhrase(null)).toBe("in Hyderabad");
  });

  it("adds the venue to every place line once it is set", () => {
    const venue = { name: "Example Hall", address: "1 Example Road, Hyderabad 500001" };
    expect(placeLabel(venue)).toBe("Example Hall, Hyderabad");
    expect(placePhrase(venue)).toBe("at Example Hall, Hyderabad");
  });

  it("splits the whole prize pool across the problem statements", () => {
    expect(prizePerStatement).toBe(75_000);
    expect(event.statementPrizes.statements * prizePerStatement).toBe(event.prizePool);
  });

  it("states who is eligible", () => {
    expect(eligibilityLabel).toBe(
      "Open to current engineering college students and engineering graduates from 2025 or later.",
    );
  });

  it("carries the dates from the official event document", () => {
    expect(event.startDate).toBe("2027-03-20");
    expect(event.endDate).toBe("2027-03-21");
  });

  it("never shows a guessed date or time", () => {
    expect(event.registrationDates).toEqual({ from: null, to: null });
    expect(event.earlyBirdDates).toEqual({ from: null, to: null });
    expect(event.hackathonStartsAt).toBeNull();
    const timed = event.hackathonStages.filter((s) => s.startsAt !== null).map((s) => s.title);
    expect(timed).toEqual(["Submit"]);
  });

  it("keeps the hackathon stages in order, on the event days", () => {
    const days = event.hackathonStages.map((s) => s.day);
    expect(days).toEqual([...days].sort());
    expect(new Set(days)).toEqual(new Set([event.startDate, event.endDate]));
    const times = event.hackathonStages.flatMap((s) => s.startsAt ?? []).map((t) => Date.parse(t));
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });

  it("quotes the configured prizes in the awards stage", () => {
    const awards = event.hackathonStages.find((s) => s.title === "Awards");
    expect(awards?.description).toContain(formatINR(event.statementPrizes.winnerRupees));
    expect(awards?.description).toContain(formatINR(event.statementPrizes.runnerUpRupees));
  });
});
