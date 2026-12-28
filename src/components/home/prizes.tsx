import { event, prizePerStatement } from "@/config/event";
import { formatINR } from "@/lib/format-inr";
import { WiredPadlock } from "../brand/padlock";
import { CountUp } from "../motion/count-up";
import { SectionHeader } from "../ui/section-header";
import { Section } from "./section";
import { VaultTeaser } from "./vault-teaser";

/**
 * Prize vault: the pool figure in the lock's own lime gradient beside the logo's open padlock and
 * its circuit fan, which reaches back toward the figure. Nothing overlaps or is clipped; on
 * phones the wired lock sits above the figure.
 */
export function Prizes() {
  return (
    <Section id="prizes" labelledBy="prizes-title" tone="surface">
      <SectionHeader id="prizes-title" index="04" eyebrow="Prizes" title="Prizes and recognition" />
      <div
        className="pcb-dots relative overflow-hidden rounded-md border border-border-strong bg-bg-deep p-lg sm:p-xl md:p-2xl xl:p-3xl"
        data-reveal
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-bg-accent" />
        <div className="grid items-center gap-x-xl gap-y-lg lg:grid-cols-[auto_1fr]">
          {/* The logo's circuit fan runs from the figure into the open padlock. */}
          <WiredPadlock className="h-auto w-full max-w-[24rem] justify-self-start lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[34rem] lg:justify-self-end" />

          <p className="text-eyebrow text-text-signal uppercase lg:col-start-1 lg:row-start-1 lg:self-end">
            Total prize pool
          </p>
          <p className="font-display text-numeral tabular-nums max-[22rem]:text-[2.5rem] lg:col-start-1 lg:row-start-2 lg:self-start">
            <CountUp value={event.prizePool} textClassName="prize-figure" />
          </p>

          <div className="flex flex-col gap-sm border-t border-border-subtle pt-lg text-body text-text-secondary lg:col-span-2 lg:row-start-3 [&>p]:max-w-[36rem]">
            <p className="text-body-lg text-text-primary">
              {formatINR(prizePerStatement)} for each of the {event.statementPrizes.statements}{" "}
              problem statements.
            </p>
            <dl className="grid max-w-[36rem] grid-cols-2 gap-px overflow-hidden rounded-sm border border-border-default bg-border-default">
              {[
                ["Winner", event.statementPrizes.winnerRupees] as const,
                ["Runner-up", event.statementPrizes.runnerUpRupees] as const,
              ].map(([place, rupees]) => (
                <div key={place} className="flex flex-col gap-2xs bg-bg-deep p-md sm:p-lg">
                  <dt className="text-eyebrow text-text-signal uppercase">{place}</dt>
                  <dd className="font-display text-heading-3 text-text-display tabular-nums">
                    {formatINR(rupees)}
                  </dd>
                </div>
              ))}
            </dl>
            <p>Additional prizes include {event.prizeExtras}.</p>
            <p>{String(event.teamCount)} teams will compete for these prizes.</p>
          </div>
        </div>
      </div>
      <VaultTeaser />
    </Section>
  );
}
