import { todayInIndia } from "@/lib/server/today";
import { Section } from "./section";
import { TimelineBoard } from "./timeline-board";

export async function Timeline() {
  return (
    <Section id="timeline" labelledBy="timeline-title">
      <TimelineBoard serverToday={await todayInIndia()} />
    </Section>
  );
}
