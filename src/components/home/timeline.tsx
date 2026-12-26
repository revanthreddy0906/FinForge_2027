import { event, venueLabel, type TimelineEntry } from "@/config/event";
import { todayInIndia } from "@/lib/server/today";
import { SectionHeader } from "../ui/section-header";
import { TimelineItem, type TimelineStatus } from "../ui/timeline-item";
import { HackathonStages } from "./hackathon-stages";
import { Section } from "./section";

/** Lit: the next registration step with a real date, or the hackathon when there is none. */
function nextStep(today: string): TimelineEntry | undefined {
  return event.timeline.find((e: TimelineEntry) => e.date !== null && e.date >= today);
}

function stepStatus(entry: TimelineEntry, today: string): TimelineStatus {
  if (entry.date !== null && entry.date < today) return "past";
  return entry === nextStep(today) ? "current" : "upcoming";
}

function hackathonStatus(today: string): TimelineStatus {
  if (event.endDate !== null && event.endDate < today) return "past";
  return nextStep(today) ? "upcoming" : "current";
}

export async function Timeline() {
  const today = await todayInIndia();
  return (
    <Section id="timeline" labelledBy="timeline-title">
      <div className="grid gap-2xl lg:grid-cols-[1fr_1.2fr] lg:gap-3xl">
        <SectionHeader
          id="timeline-title"
          index="03"
          eyebrow="Timeline"
          title="From registration to awards"
          description={
            <>
              The hackathon runs {event.dateLabel}. Registration dates are announced soon. Follow{" "}
              <a
                href={event.instagram.url}
                className="text-text-accent underline decoration-border-frame underline-offset-4"
                rel="noopener noreferrer"
                target="_blank"
              >
                @{event.instagram.handle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              for updates.
            </>
          }
        />
        <ol className="relative" data-reveal>
          <span
            aria-hidden="true"
            className="timeline-rail absolute top-2 bottom-xl left-[calc(0.5rem-0.5px)] w-px origin-top bg-decor-circuit/60"
          />
          {event.timeline.map((entry) => (
            <TimelineItem
              key={entry.title}
              title={entry.title}
              description={entry.description}
              dateLabel={entry.dateLabel}
              dateTime={entry.date}
              status={stepStatus(entry, today)}
            />
          ))}
          <TimelineItem
            title={`The ${String(event.hackathonHours)}-hour hackathon`}
            description={`At ${venueLabel}. Open a stage to see what happens.`}
            dateLabel={event.dateLabel}
            dateTime={event.startDate}
            status={hackathonStatus(today)}
          >
            <HackathonStages />
          </TimelineItem>
        </ol>
      </div>
    </Section>
  );
}
