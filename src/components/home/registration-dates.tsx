import { eligibilityLabel, event, teamSizeLabel, type DateWindow } from "@/config/event";
import { windowStatus, type WindowStatus } from "@/lib/schedule";
import { NodeDot } from "../brand/node-dot";
import { ButtonLink } from "../ui/button";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });
const dateLabel = (day: string) => dateFormat.format(Date.parse(`${day}T00:00:00Z`));

const statusLabel = new Map<WindowStatus, string>([
  ["unknown", "Dates TBA"],
  ["soon", "Opens soon"],
  ["open", "Open now"],
  ["closed", "Closed"],
]);

/** The switch in the event config decides whether registration is open; dates only describe it. */
const registrationStatus = new Map<typeof event.registration, WindowStatus>([
  ["coming-soon", "soon"],
  ["open", "open"],
  ["closed", "closed"],
]);

function DateEnd({
  label,
  day,
  lit = false,
  className = "",
}: {
  label: string;
  day: string | null;
  lit?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-xs ${className}`}>
      <dt className="text-body-sm text-text-secondary">{label}</dt>
      <dd
        className={`font-display text-heading-4 ${day === null ? "text-text-muted" : lit ? "text-text-signal" : "text-text-display"}`}
      >
        {day === null ? "Date TBA" : <time dateTime={day}>{dateLabel(day)}</time>}
      </dd>
    </div>
  );
}

/** One window as a wired pair: the light runs along the trace from its first day to its last. */
function WindowCard({
  title,
  from,
  to,
  dates,
  status,
}: {
  title: string;
  from: string;
  to: string;
  dates: DateWindow;
  status: WindowStatus;
}) {
  const open = status === "open";
  return (
    <section
      aria-label={title}
      data-reveal
      className={`flex flex-col gap-lg rounded-lg border bg-bg-deep p-lg ${open ? "border-bg-accent" : "border-border-default"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <h3 className="font-display text-heading-3 text-text-display">{title}</h3>
        <span
          className={`rounded-full px-sm py-2xs text-body-sm font-semibold ${open ? "bg-bg-accent text-text-on-accent" : "bg-bg-raised text-text-primary"}`}
        >
          {statusLabel.get(status)}
        </span>
      </div>
      <div aria-hidden="true" className="flex items-center">
        <NodeDot kind={status === "closed" ? "solid" : open ? "glow" : "ring"} className="size-3" />
        <span className="relative h-px flex-1 bg-decor-circuit">
          {status !== "closed" && (
            <span className="phase-signal absolute inset-x-0 -top-[2.5px]">
              <span className="node-halo block size-1.5 rounded-full bg-decor-node" />
            </span>
          )}
        </span>
        <NodeDot kind={status === "closed" ? "solid" : "ring"} className="size-3" />
      </div>
      <dl className="flex justify-between gap-md">
        <DateEnd label={from} day={dates.from} lit={open} />
        <DateEnd label={to} day={dates.to} className="text-right" />
      </dl>
    </section>
  );
}

const goodToKnow = [
  `The team leader registers the full team of ${teamSizeLabel}.`,
  `${String(event.teamCount)} teams will compete.`,
  eligibilityLabel,
] as const;

/** The timeline before the event: when registration and early bird start and end, and no more. */
export function RegistrationDates({ today }: { today: string }) {
  const registration = registrationStatus.get(event.registration) ?? "unknown";
  const earlyBird =
    registration === "closed" ? "closed" : windowStatus(event.earlyBirdDates, today);
  return (
    <div className="flex flex-col gap-xl">
      <div className="grid gap-lg md:grid-cols-2">
        <WindowCard
          title="Registration"
          from="Starts"
          to="Ends"
          dates={event.registrationDates}
          status={registration}
        />
        <WindowCard
          title="Early bird"
          from="Starts"
          to="Ends"
          dates={event.earlyBirdDates}
          status={earlyBird}
        />
      </div>
      <ul
        className="grid gap-md text-body text-text-secondary md:grid-cols-3 md:gap-lg"
        data-reveal
      >
        {goodToKnow.map((fact) => (
          <li key={fact} className="flex gap-sm">
            <NodeDot kind="solid" className="mt-2" />
            {fact}
          </li>
        ))}
      </ul>
      {event.registration === "open" && (
        <ButtonLink href={event.registrationPath} className="self-start">
          Register your team
        </ButtonLink>
      )}
    </div>
  );
}
