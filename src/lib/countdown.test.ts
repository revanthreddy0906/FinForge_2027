import { describe, expect, it } from "vitest";
import { countdownAt, countdownWindow, indiaDate } from "./countdown";

const dates = { startDate: "2027-03-20", endDate: "2027-03-21", hackathonStartsAt: null };
const at = (iso: string) => Date.parse(iso);

function windowFor(overrides: Partial<Parameters<typeof countdownWindow>[0]> = {}) {
  const w = countdownWindow({ ...dates, ...overrides });
  if (!w) throw new Error("expected a countdown window");
  return w;
}

describe("countdownWindow", () => {
  it("runs to midnight in India while the start time is unconfirmed", () => {
    expect(windowFor()).toEqual({
      targetMs: at("2027-03-19T18:30:00Z"),
      endMs: at("2027-03-21T18:30:00Z"),
      until: "20 March 2027",
    });
  });

  it("runs to the hackathon start once it is set", () => {
    const w = windowFor({ hackathonStartsAt: "2027-03-20T09:00:00+05:30" });
    expect(w.targetMs).toBe(at("2027-03-20T03:30:00Z"));
    expect(w.until).toBe("the hackathon starts");
  });

  it("is absent while the dates are not set", () => {
    expect(countdownWindow({ ...dates, startDate: null })).toBeNull();
    expect(countdownWindow({ ...dates, endDate: null })).toBeNull();
  });
});

describe("countdownAt", () => {
  const w = windowFor();

  it("splits the time left into days, hours, minutes and seconds", () => {
    expect(countdownAt(at("2026-12-26T12:00:00+05:30"), w)).toEqual({
      phase: "before",
      days: 83,
      hours: 12,
      minutes: 0,
      seconds: 0,
    });
    expect(countdownAt(at("2027-03-18T22:58:57+05:30"), w)).toEqual({
      phase: "before",
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 3,
    });
  });

  it("shows one second until the very last moment, then goes live", () => {
    expect(countdownAt(w.targetMs - 1, w)).toMatchObject({ phase: "before", seconds: 1 });
    expect(countdownAt(w.targetMs, w)).toEqual({ phase: "live" });
  });

  it("stays live for both days, then ends", () => {
    expect(countdownAt(w.endMs - 1, w)).toEqual({ phase: "live" });
    expect(countdownAt(w.endMs, w)).toEqual({ phase: "over" });
  });
});

describe("indiaDate", () => {
  it("changes day at midnight in India, not UTC", () => {
    expect(indiaDate(at("2027-03-19T18:29:59Z"))).toBe("2027-03-19");
    expect(indiaDate(at("2027-03-19T18:30:00Z"))).toBe("2027-03-20");
  });
});
