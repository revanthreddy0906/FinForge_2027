import type { ReactNode } from "react";

export type TimelineStatus = "past" | "current" | "upcoming";

interface TimelineItemProps {
  title: string;
  description: string;
  dateLabel: string;
  dateTime?: string | null;
  status: TimelineStatus;
  /** Extra content under the description, such as the hackathon's stages. */
  children?: ReactNode;
}

const markers = new Map<TimelineStatus, string>([
  ["past", "bg-decor-circuit"],
  ["current", "bg-decor-node node-halo"],
  ["upcoming", "border-2 border-decor-circuit bg-bg-deep"],
]);

/** Timeline step: a circuit node on the rail (lit for the current step). The rail is the parent's. */
export function TimelineItem({
  title,
  description,
  dateLabel,
  dateTime,
  status,
  children,
}: TimelineItemProps) {
  return (
    <li
      className="timeline-item relative grid grid-cols-[1rem_minmax(0,1fr)] gap-lg pb-xl"
      aria-current={status === "current" ? "step" : undefined}
    >
      <span aria-hidden="true" className="relative flex justify-center pt-1">
        <span
          className={`timeline-marker block size-3 rounded-full ${markers.get(status) ?? ""}`}
        />
      </span>
      <div className="flex flex-col gap-xs">
        <p
          className={`text-eyebrow uppercase ${status === "current" ? "text-text-signal" : "text-text-muted"}`}
        >
          {dateTime ? <time dateTime={dateTime}>{dateLabel}</time> : dateLabel}
        </p>
        <h3 className="font-display text-heading-3 text-text-display">{title}</h3>
        <p className="text-body text-text-secondary">{description}</p>
        {children}
      </div>
    </li>
  );
}
