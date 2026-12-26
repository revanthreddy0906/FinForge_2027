import { event, venueLabel } from "@/config/event";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";
import { TimelineBoard } from "./timeline-board";

export function Timeline() {
  return (
    <Section id="timeline" labelledBy="timeline-title">
      <SectionHeader
        id="timeline-title"
        index="03"
        eyebrow="Timeline"
        title="From registration to awards"
        description={
          <>
            The {String(event.hackathonHours)}-hour hackathon runs {event.dateLabel} at {venueLabel}
            . Select a step to see what happens. Times still to come are announced on{" "}
            <a
              href={event.instagram.url}
              className="text-text-accent underline decoration-border-frame underline-offset-4"
              rel="noopener noreferrer"
              target="_blank"
            >
              @{event.instagram.handle}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </>
        }
      />
      <TimelineBoard />
    </Section>
  );
}
