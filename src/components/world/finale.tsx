import type { CSSProperties } from "react";
import { event } from "@/config/event";
import { PADLOCK_VIEWBOX } from "../brand/padlock-geometry";
import { PadlockShapes, SHACKLE_TRAVEL } from "../brand/padlock";
import { ButtonLink } from "../ui/button";

/** The end of the scroll: the logo's open padlock closes, and the visitor gets the next step. */
export function Finale() {
  return (
    <section
      aria-labelledby="finale-title"
      className="overflow-hidden px-gutter py-section text-center"
    >
      <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-lg">
        <svg
          viewBox={PADLOCK_VIEWBOX}
          aria-hidden="true"
          focusable="false"
          className="finale-lock h-auto w-40 md:w-56"
          style={{ "--shackle-travel": `${String(SHACKLE_TRAVEL)}px` } as CSSProperties}
        >
          <PadlockShapes />
        </svg>
        <h2
          id="finale-title"
          className="font-display text-display-lg text-balance text-text-display"
        >
          Now keep it locked
        </h2>
        <p className="text-body-lg text-pretty text-text-secondary">
          You&apos;ve seen the problem. The vault cases are where you practise, and{" "}
          {event.dateLabel} is where you build the answer.
        </p>
        <div className="flex w-full flex-col justify-center gap-sm sm:w-auto sm:flex-row">
          <ButtonLink href="/vault" prefetch={false}>
            Crack the vault
          </ButtonLink>
          {event.registration !== "closed" && (
            <ButtonLink href={event.registrationPath} prefetch={false} variant="secondary">
              Register your team
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
