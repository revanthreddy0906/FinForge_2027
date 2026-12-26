import { describe, expect, it } from "vitest";
import { indiaTime, nextTimedStage, stageStatuses, windowStatus } from "./schedule";

const at = (iso: string) => Date.parse(`${iso}+05:30`);
const end = at("2027-03-22T00:00:00");

/** Panel (unknown), timer and build at 9 AM, submit at 7 AM next day, then unknown stages. */
const stages = [
  { title: "Panel", startsAt: null, kind: "moment" },
  { title: "Timer", startsAt: "2027-03-20T09:00:00+05:30", kind: "moment" },
  { title: "Build", startsAt: "2027-03-20T09:00:00+05:30" },
  { title: "Submit", startsAt: "2027-03-21T07:00:00+05:30", kind: "moment" },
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

describe("breaks", () => {
  const withLunch = [
    { title: "Build", startsAt: "2027-03-20T09:00:00+05:30" },
    {
      title: "Lunch",
      startsAt: "2027-03-20T13:00:00+05:30",
      endsAt: "2027-03-20T14:00:00+05:30",
      kind: "break",
    },
    { title: "Submit", startsAt: "2027-03-21T07:00:00+05:30", kind: "moment" },
  ] as const;

  it.each([
    ["2027-03-20T12:59:59", ["now", "upcoming", "upcoming"]],
    ["2027-03-20T13:00:00", ["now", "now", "upcoming"]],
    ["2027-03-20T14:00:00", ["now", "past", "upcoming"]],
    ["2027-03-21T07:00:00", ["past", "past", "past"]],
  ])("runs inside the stage around it at %s", (time, expected) => {
    expect(stageStatuses(withLunch, at(time), end)).toEqual(expected);
  });
});

describe("windowStatus", () => {
  const dates = { from: "2027-01-10", to: "2027-01-20" };

  it.each([
    ["2027-01-09", "soon"],
    ["2027-01-10", "open"],
    ["2027-01-20", "open"],
    ["2027-01-21", "closed"],
  ])("on %s is %s", (today, expected) => {
    expect(windowStatus(dates, today)).toBe(expected);
  });

  it("claims nothing while the start is unknown", () => {
    expect(windowStatus({ from: null, to: null }, "2027-01-10")).toBe("unknown");
    expect(windowStatus({ from: null, to: "2027-01-20" }, "2027-01-21")).toBe("closed");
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
