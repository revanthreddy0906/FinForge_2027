import { event } from "@/config/event";
import { ContactCards } from "../contact-phones";
import { SectionHeader } from "../ui/section-header";
import { ShieldScene } from "../world/scenes";
import { Section } from "./section";

export function Sponsors() {
  const hasSponsors = event.sponsors.length > 0;
  const openSlots = event.partnerSlots.slice(event.sponsors.length);
  return (
    <Section id="sponsors" labelledBy="sponsors-title" scene={<ShieldScene />}>
      <SectionHeader
        id="sponsors-title"
        index="05"
        eyebrow="Sponsors"
        title={hasSponsors ? "Backed by" : "Four slots, all open"}
        description="Want your team in front of students building fraud and security tools? Write to the club or call the organisers."
      />
      <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-4 lg:gap-lg">
        {event.sponsors.map((s) => (
          <li key={s.name} data-reveal>
            <a
              href={s.url}
              rel="noopener noreferrer"
              target="_blank"
              className="grid h-full min-h-24 place-items-center rounded-sm border border-border-strong bg-bg-deep p-lg text-label text-text-primary"
            >
              {s.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        {openSlots.map((slot) => (
          <li
            key={slot.title}
            data-reveal
            className="flex flex-col gap-xs rounded-sm border border-dashed border-border-strong bg-bg-canvas/70 p-lg"
          >
            <p className="text-body-sm text-text-signal">This slot is open</p>
            <h3 className="font-display text-heading-4 text-text-display">{slot.title}</h3>
            <p className="text-body-sm text-text-secondary">{slot.body}</p>
          </li>
        ))}
      </ul>
      <ContactCards />
    </Section>
  );
}
