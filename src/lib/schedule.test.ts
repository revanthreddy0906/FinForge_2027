import { describe, expect, it } from "vitest";
import { indiaTime, nextTimedStage, stageStatuses } from "./schedule";

const at = (iso: string) => Date.parse(`${iso}+05:30`);
const end = at("2027-03-22T00:00:00");

/** Panel (unknown), timer and build at 9 AM, submit at 7 AM next day, then unknown stages. */
const stages = [
  { title: "Panel", startsAt: null, moment: true },
  { title: "Timer", startsAt: "2027-03-20T09:00:00+05:30", moment: true },
  { title: "Build", startsAt: "2027-03-20T09:00:00+05:30" },
  { title: "Submit", startsAt: "2027-03-21T07:00:00+05:30", moment: true },
  { title: "Pitch", startsAt: null },
] as const;

describe("stageStatuses", () => {
  it("marks nothing before the first confirmed time", () => {
    expect(new Set(stageStatuses(stages, at("2027-03-20T08:59:59"), end))).toEqual(
      new Set(["upcoming"]),
    );
  });

  it("marks the running stage now and everything before it past", () => {
    expect(stageStatuses(stages, at("2027-03-20T09:00:00"), end)).toEqual([
      "past",
      "past",
      "now",
      "upcoming",
      "upcoming",
    ]);
  });

  it("finishes a deadline when it arrives, without guessing what follows", () => {
    expect(stageStatuses(stages, at("2027-03-21T07:00:00"), end)).toEqual([
      "past",
      "past",
      "past",
      "past",
      "upcoming",
    ]);
  });

  it("marks everything past once the event is over", () => {
    expect(new Set(stageStatuses(stages, end, end))).toEqual(new Set(["past"]));
  });
});

describe("nextTimedStage", () => {
  it("finds the next confirmed time", () => {
    expect(nextTimedStage(stages, at("2027-03-20T12:00:00"))).toEqual({
      stage: stages[3],
      atMs: at("2027-03-21T07:00:00"),
    });
  });

  it("is empty when no confirmed time is left", () => {
    expect(nextTimedStage(stages, at("2027-03-21T07:00:00"))).toBeUndefined();
  });
});

describe("indiaTime", () => {
  it("formats in India time and drops empty minutes", () => {
    expect(indiaTime(at("2027-03-21T07:00:00"))).toBe("7 AM");
    expect(indiaTime(at("2027-03-21T13:30:00"))).toBe("1:30 PM");
  });
});
