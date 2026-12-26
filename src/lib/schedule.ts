export type StageStatus = "past" | "now" | "upcoming";

interface TimedStage {
  readonly startsAt: string | null;
  readonly moment?: true;
}

const startMs = (stage: TimedStage) =>
  stage.startsAt === null ? null : Date.parse(stage.startsAt);

/**
 * Where each stage stands, from confirmed times only. The latest stage to have started is "now"
 * (a moment, such as a deadline, is simply done) and everything before it is past. Stages with no
 * time are never called "now": they stay upcoming until a later stage has started.
 */
export function stageStatuses(
  stages: readonly TimedStage[],
  nowMs: number,
  endMs: number,
): StageStatus[] {
  if (nowMs >= endMs) return stages.map(() => "past");
  const latest = stages.findLastIndex((s) => {
    const at = startMs(s);
    return at !== null && at <= nowMs;
  });
  return stages.map((stage, i) => {
    if (i > latest) return "upcoming";
    return i < latest || stage.moment ? "past" : "now";
  });
}

/** The next stage with a confirmed time, or undefined when none is left. */
export function nextTimedStage<T extends TimedStage>(
  stages: readonly T[],
  nowMs: number,
): { stage: T; atMs: number } | undefined {
  for (const stage of stages) {
    const atMs = startMs(stage);
    if (atMs !== null && atMs > nowMs) return { stage, atMs };
  }
  return undefined;
}

/** Clock time in India, e.g. "7 AM" or "9:30 AM". */
export function indiaTime(ms: number): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  })
    .format(ms)
    .replace(":00", "")
    .replace(/\s/g, " ");
}
