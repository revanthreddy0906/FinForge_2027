const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** India Standard Time has no daylight saving, so the offset is fixed. */
const IST_OFFSET = "+05:30";
const IST_OFFSET_MS = 5.5 * HOUR;

export interface CountdownWindow {
  /** The moment the counter reaches zero (ms since the epoch). */
  targetMs: number;
  /** The moment the event is over (ms since the epoch). */
  endMs: number;
  /** What the counter runs to, e.g. "20 March 2027". */
  until: string;
}

export type CountdownState =
  | { phase: "before"; days: number; hours: number; minutes: number; seconds: number }
  | { phase: "live" }
  | { phase: "over" };

interface EventDates {
  startDate: string | null;
  endDate: string | null;
  hackathonStartsAt: string | null;
}

/** The calendar date in India (YYYY-MM-DD) at the given moment. */
export function indiaDate(ms: number): string {
  return new Date(ms + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/**
 * What the counter runs to: the confirmed start time, or midnight in India as the first day
 * begins. The event is over at midnight after the last day. Null while the dates are not set.
 */
export function countdownWindow(dates: EventDates): CountdownWindow | null {
  if (dates.startDate === null || dates.endDate === null) return null;
  const firstDayMs = Date.parse(`${dates.startDate}T00:00:00${IST_OFFSET}`);
  const until =
    dates.hackathonStartsAt === null
      ? new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(
          firstDayMs,
        )
      : "the hackathon starts";
  return {
    targetMs: dates.hackathonStartsAt === null ? firstDayMs : Date.parse(dates.hackathonStartsAt),
    endMs: Date.parse(`${dates.endDate}T00:00:00${IST_OFFSET}`) + DAY,
    until,
  };
}

export function countdownAt(
  nowMs: number,
  { targetMs, endMs }: Pick<CountdownWindow, "targetMs" | "endMs">,
): CountdownState {
  if (nowMs >= endMs) return { phase: "over" };
  if (nowMs >= targetMs) return { phase: "live" };
  // Round up, so the last second reads 1 and zero is the moment the phase changes.
  const left = Math.ceil((targetMs - nowMs) / SECOND) * SECOND;
  return {
    phase: "before",
    days: Math.floor(left / DAY),
    hours: Math.floor((left % DAY) / HOUR),
    minutes: Math.floor((left % HOUR) / MINUTE),
    seconds: Math.floor((left % MINUTE) / SECOND),
  };
}
