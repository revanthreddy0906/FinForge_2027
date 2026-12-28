"use client";

import { event, eventAtPlace } from "@/config/event";
import { useSecond } from "@/lib/browser/use-second";
import { indiaDate } from "@/lib/countdown";
import { SectionHeader } from "../ui/section-header";
import { EventSchedule } from "./event-schedule";
import { RegistrationDates } from "./registration-dates";

const instagram = (
  <a
    href={event.instagram.url}
    className="text-text-accent underline decoration-border-frame underline-offset-4"
    rel="noopener noreferrer"
    target="_blank"
  >
    @{event.instagram.handle}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

const startLabel =
  event.startDate === null
    ? "the day"
    : new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
        Date.parse(event.startDate),
      );

/**
 * The timeline's two views. Until the first event day it shows only the registration and early
 * bird dates; from midnight in India on that day it becomes the full event schedule, live, even on
 * a page that is already open. `serverToday` picks the view for the server HTML.
 */
export function TimelineBoard({ serverToday }: { serverToday: string }) {
  const second = useSecond();
  const nowMs = second === null ? null : second * 1000;
  const today = nowMs === null ? serverToday : indiaDate(nowMs);

  if (event.startDate !== null && today >= event.startDate) {
    return (
      <>
        <SectionHeader
          id="timeline-title"
          index="03"
          eyebrow="Timeline"
          title="The event schedule"
          description={`${event.dateLabel} ${eventAtPlace}. Select a step for details.`}
        />
        <EventSchedule nowMs={nowMs} />
      </>
    );
  }
  return (
    <>
      <SectionHeader
        id="timeline-title"
        index="03"
        eyebrow="Timeline"
        title="Registration dates"
        description={
          <>
            Dates will be announced on {instagram}. The full event schedule will appear here on{" "}
            {startLabel}.
          </>
        }
      />
      <RegistrationDates today={today} />
    </>
  );
}
