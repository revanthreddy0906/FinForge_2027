import { event } from "@/config/event";

/**
 * The hackathon's stages as native disclosures: they work before (and without) JavaScript, by
 * touch and by keyboard. Sharing a `name` makes the browser close the open one when another opens.
 */
export function HackathonStages() {
  return (
    <ol className="mt-sm border-t border-border-default">
      {event.hackathonStages.map((stage, i) => (
        <li key={stage.title}>
          <details
            name="hackathon-stage"
            open={i === 0}
            className="stage group border-b border-border-default"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-sm py-sm">
              <h4 className="flex-1 text-heading-4 text-text-primary group-open:text-text-signal">
                {stage.title}
              </h4>
              <span
                className={`shrink-0 text-body-sm ${stage.time ? "font-semibold text-text-accent" : "text-text-muted"}`}
              >
                {stage.time ?? "Time TBA"}
              </span>
              <span aria-hidden="true" className="relative size-6 shrink-0 text-text-accent">
                <span className="absolute top-1/2 left-[5px] h-[1.5px] w-3.5 -translate-y-1/2 bg-current" />
                <span className="absolute top-[5px] left-1/2 h-3.5 w-[1.5px] -translate-x-1/2 bg-current transition-[transform,opacity] duration-(--duration-base) ease-in-out group-open:rotate-90 group-open:opacity-0" />
              </span>
            </summary>
            <p className="stage-body pr-xl pb-md text-body text-text-secondary">
              {stage.description}
            </p>
          </details>
        </li>
      ))}
    </ol>
  );
}
