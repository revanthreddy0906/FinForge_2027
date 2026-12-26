"use client";

import { event, type HackathonStage, type TimelineEntry } from "@/config/event";
import { useSecond } from "@/lib/browser/use-second";
import { countdownWindow } from "@/lib/countdown";
import { indiaTime, nextTimedStage, stageStatuses, type StageStatus } from "@/lib/schedule";
import { NodeDot } from "../brand/node-dot";

const stages: readonly HackathonStage[] = event.hackathonStages;
const steps: readonly TimelineEntry[] = event.timeline;
const eventWindow = countdownWindow(event);

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Kolkata",
});
const dayLabel = (day: string) =>
  dayFormat.format(Date.parse(`${day}T00:00:00+05:30`)).replace(",", "");

const statusWord = new Map<StageStatus, string>([
  ["past", "Done"],
  ["now", "Now"],
]);

interface Row {
  title: string;
  description: string;
  when: string;
  confirmed: boolean;
  status: StageStatus;
}

interface Phase {
  name: string;
  status: StageStatus;
  detail: string;
}

/** Registration follows the config state, and is over once the event begins. */
function registrationStatuses(started: boolean): { open: StageStatus; close: StageStatus } {
  if (started || event.registration === "closed") return { open: "past", close: "past" };
  return { open: event.registration === "open" ? "now" : "upcoming", close: "upcoming" };
}

const registrationDetail = {
  "coming-soon": "Opens soon",
  open: "Open now",
  closed: "Closed",
} as const;

/** The whole board for one moment in time. With no clock yet (server HTML) it is the plain plan. */
function boardAt(nowMs: number | null) {
  const started = nowMs !== null && eventWindow !== null && nowMs >= eventWindow.targetMs;
  const statuses: StageStatus[] =
    nowMs === null || eventWindow === null
      ? stages.map(() => "upcoming")
      : stageStatuses(stages, nowMs, eventWindow.endMs);
  const registration = registrationStatuses(started);

  const before: Row[] = steps.map((step, i) => ({
    title: step.title,
    description: step.description,
    when: step.dateLabel,
    confirmed: step.date !== null,
    status: i === 0 ? registration.open : registration.close,
  }));
  const rows = stages.map((stage, i) => ({
    title: stage.title,
    description: stage.description,
    when: stage.startsAt === null ? "Time TBA" : indiaTime(Date.parse(stage.startsAt)),
    confirmed: stage.startsAt !== null,
    status: statuses.at(i) ?? "upcoming",
    day: stage.day,
    phase: stage.phase,
  }));

  const hackathonPhase = (name: string, id: HackathonStage["phase"]): Phase => {
    const own = rows.filter((r) => r.phase === id);
    const status: StageStatus = own.every((r) => r.status === "past")
      ? "past"
      : own.some((r) => r.status !== "upcoming")
        ? "now"
        : "upcoming";
    const day = own.at(0)?.day;
    return { name, status, detail: statusWord.get(status) ?? (day ? dayLabel(day) : "") };
  };
  const phases: Phase[] = [
    {
      name: "Register",
      status: registration.close === "past" ? "past" : registration.open,
      detail: started ? "Closed" : registrationDetail[event.registration],
    },
    hackathonPhase("Build", "build"),
    hackathonPhase("Pitch", "pitch"),
    hackathonPhase("Awards", "awards"),
  ];

  const days = [...new Set(stages.map((s) => s.day))].map((day) => ({
    label: dayLabel(day),
    rows: rows.filter((r) => r.day === day),
  }));
  const next = started ? nextTimedStage(stages, nowMs) : undefined;
  return {
    phases,
    groups: [{ label: "Before the event", rows: before }, ...days],
    next: next && `Next: ${next.stage.title} at ${indiaTime(next.atMs)}`,
    // Open the current stage, or else the next one to come.
    openTitle: rows.find((r) => r.status !== "past")?.title,
  };
}

const phaseTone = new Map<StageStatus, string>([
  ["past", "border-border-default bg-bg-canvas text-text-muted"],
  ["now", "border-bg-accent bg-bg-accent text-text-on-accent"],
  ["upcoming", "border-border-default bg-bg-deep text-text-primary"],
]);

/** The four phases as wired chips. The signal leaves the lit phase, or the first one to come. */
function PhaseBar({ phases }: { phases: readonly Phase[] }) {
  const lit = phases.findIndex((p) => p.status !== "past");
  return (
    <ol
      aria-label="Event phases"
      className="grid grid-cols-2 gap-sm lg:grid-cols-4 lg:gap-2xl"
      data-reveal
    >
      {phases.map((phase, i) => (
        <li
          key={phase.name}
          className="relative"
          aria-current={phase.status === "now" ? "step" : undefined}
        >
          <div
            className={`flex h-full items-center gap-sm rounded-full border px-md py-sm sm:px-lg ${phaseTone.get(phase.status) ?? ""}`}
          >
            <PhaseMark status={phase.status} />
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-label">{phase.name}</span>
              <span className="text-body-sm">{phase.detail}</span>
            </span>
          </div>
          {i < phases.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-full hidden h-px w-2xl bg-decor-circuit lg:block"
            >
              {i === lit && (
                <span className="phase-signal absolute inset-x-0 -top-[2.5px]">
                  <span className="node-halo block size-1.5 rounded-full bg-decor-node" />
                </span>
              )}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

function PhaseMark({ status }: { status: StageStatus }) {
  if (status === "past") return <Tick />;
  if (status === "upcoming") return <NodeDot kind="ring" className="size-3" />;
  return (
    <span aria-hidden="true" className="relative size-3 shrink-0">
      <span className="absolute inset-0 rounded-full border-2 border-text-on-accent" />
      <span className="circuit-node-pulse absolute inset-[3px] rounded-full bg-text-on-accent" />
    </span>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 shrink-0 text-decor-circuit">
      <path d="M1.5 6.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const rowTone = new Map<StageStatus, string>([
  ["past", "text-text-muted"],
  ["now", "bg-bg-accent text-text-on-accent"],
  ["upcoming", "text-text-primary"],
]);

/**
 * One step as a native disclosure: it opens before (and without) JavaScript, by touch and by
 * keyboard. Sharing a `name` makes the browser close the open one when another opens.
 */
function StageRow({ row, open }: { row: Row; open: boolean }) {
  const now = row.status === "now";
  return (
    <li aria-current={now ? "step" : undefined}>
      <details
        name="timeline-stage"
        open={open}
        data-status={row.status}
        className={`stage group rounded-md ${rowTone.get(row.status) ?? ""}`}
      >
        <summary className="grid min-h-12 cursor-pointer list-none grid-cols-[4.75rem_minmax(0,1fr)_1.5rem] items-center gap-sm rounded-md px-sm py-xs">
          <span
            className={`text-body-sm ${now ? "" : row.confirmed ? "text-text-accent" : "text-text-muted"} ${row.confirmed ? "font-semibold" : ""}`}
          >
            {row.when}
          </span>
          <span className="flex flex-wrap items-center gap-x-sm">
            <h4
              className={`text-label ${row.status === "past" ? "line-through decoration-decor-circuit" : ""}`}
            >
              {row.title}
            </h4>
            {now && (
              <span className="flex items-center gap-2xs rounded-full bg-bg-deep px-xs text-body-sm font-semibold text-text-signal">
                <NodeDot className="circuit-node-pulse size-1.5" />
                Now
              </span>
            )}
            {row.status === "past" && <span className="sr-only">(done)</span>}
          </span>
          <span
            aria-hidden="true"
            className={`relative size-6 ${now ? "text-text-on-accent" : "text-text-accent"}`}
          >
            <span className="absolute top-1/2 left-[5px] h-[1.5px] w-3.5 -translate-y-1/2 bg-current" />
            <span className="absolute top-[5px] left-1/2 h-3.5 w-[1.5px] -translate-x-1/2 bg-current transition-[transform,opacity] duration-(--duration-base) ease-in-out group-open:rotate-90 group-open:opacity-0" />
          </span>
        </summary>
        <p
          className={`stage-body px-sm pb-sm text-body-sm sm:pl-[6.25rem] ${now ? "" : "text-text-secondary"}`}
        >
          {row.description}
        </p>
      </details>
    </li>
  );
}

/**
 * The event as a running order: a phase bar over a day-by-day schedule. On 20 and 21 March it
 * follows the visitor's clock, ticking stages off and lighting the current one from the confirmed
 * times in the event config; stages without a time never claim to be happening.
 */
export function TimelineBoard() {
  const second = useSecond();
  const { phases, groups, next, openTitle } = boardAt(second === null ? null : second * 1000);
  return (
    <div className="flex flex-col gap-xl">
      <PhaseBar phases={phases} />
      {next && (
        <p className="flex items-center gap-sm text-body-lg text-text-signal">
          <NodeDot className="circuit-node-pulse" />
          {next}
        </p>
      )}
      <div className="grid gap-lg lg:grid-cols-3" data-reveal>
        {groups.map((group) => {
          const today = group.rows.some((r) => r.status === "now");
          return (
            <section
              key={group.label}
              aria-label={group.label}
              className={`flex flex-col gap-sm rounded-lg border bg-bg-deep p-sm pt-md ${today ? "border-border-strong" : "border-border-default"}`}
            >
              <h3 className="px-sm font-display text-heading-4 text-text-display">{group.label}</h3>
              <ol className="flex flex-col gap-2xs">
                {group.rows.map((row) => (
                  <StageRow key={row.title} row={row} open={row.title === openTitle} />
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
